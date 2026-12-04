/**
 * UpCraft – Landing page One Page Checkout
 * 1) POST /wp-json/upcraft/v1/landing-order : tạo đơn WooCommerce thật từ landing page (GitHub Pages)
 * 2) GET  /?upc_lp_cart=43:607:Xám bạc:2,86:0::1 : thêm nhiều sản phẩm vào giỏ rồi chuyển tới trang thanh toán
 * Chỉ nhận các sản phẩm của landing, chống spam bằng honeypot + giới hạn 5 đơn / giờ / IP.
 */
if ( ! defined( 'ABSPATH' ) ) exit;

function upc_lp_catalog() {
	// product_id => [variation_id, attribute key, allowed colours]
	return array(
		43  => array( 607, 'mau-sac', array( 'Xám bạc', 'Xanh navy', 'Xanh rêu', 'Đỏ đô', 'Đen than' ) ),
		28  => array( 0, 'mau-sac', array( 'Đỏ đô' => 310, 'Đen' => 311, 'Vàng' => 312, 'Xanh navy' => 313 ) ),
		86  => null, 68 => null, 351 => null, 80 => null, 347 => null,
	);
}

/** Chuẩn hoá 1 dòng hàng → [product_id, variation_id, variation attrs, qty] hoặc WP_Error */
function upc_lp_line( $pid, $color, $qty ) {
	$cat = upc_lp_catalog();
	$pid = (int) $pid;
	$qty = max( 1, min( 10, (int) $qty ) );
	if ( ! array_key_exists( $pid, $cat ) ) return new WP_Error( 'bad_product', 'Sản phẩm không hợp lệ.' );
	$c = $cat[ $pid ];
	if ( null === $c ) return array( $pid, 0, array(), $qty );
	$color = sanitize_text_field( (string) $color );
	if ( 43 === $pid ) {
		if ( ! in_array( $color, $c[2], true ) ) $color = $c[2][0];
		return array( $pid, $c[0], array( 'attribute_' . $c[1] => $color ), $qty );
	}
	if ( ! isset( $c[2][ $color ] ) ) { $color = array_key_first( $c[2] ); }
	return array( $pid, $c[2][ $color ], array( 'attribute_' . $c[1] => $color ), $qty );
}

/* ---------- 1. REST: tạo đơn ---------- */
add_action( 'rest_api_init', function () {
	register_rest_route( 'upcraft/v1', '/landing-order', array(
		'methods'             => 'POST',
		'permission_callback' => '__return_true',
		'callback'            => 'upc_lp_create_order',
	) );
} );

function upc_lp_create_order( WP_REST_Request $req ) {
	if ( ! function_exists( 'wc_create_order' ) ) return new WP_Error( 'no_wc', 'Cửa hàng tạm thời không nhận đơn.', array( 'status' => 503 ) );
	$p = $req->get_json_params();
	if ( ! is_array( $p ) ) $p = $req->get_body_params();
	if ( ! empty( $p['website'] ) ) return new WP_Error( 'spam', 'Không gửi được đơn.', array( 'status' => 400 ) ); // honeypot

	$ip  = WC_Geolocation::get_ip_address();
	$key = 'upc_lp_rl_' . md5( $ip );
	$n   = (int) get_transient( $key );
	if ( $n >= 5 ) return new WP_Error( 'rate', 'Bạn đã gửi nhiều đơn liên tiếp. Vui lòng thử lại sau 1 giờ hoặc gọi 0961 554 122.', array( 'status' => 429 ) );

	$name  = trim( sanitize_text_field( $p['name'] ?? '' ) );
	$phone = preg_replace( '/[^0-9+]/', '', (string) ( $p['phone'] ?? '' ) );
	$addr  = trim( sanitize_text_field( $p['address'] ?? '' ) );
	$city  = trim( sanitize_text_field( $p['city'] ?? '' ) );
	$email = sanitize_email( $p['email'] ?? '' );
	$note  = sanitize_textarea_field( $p['note'] ?? '' );
	$pay   = ( $p['payment'] ?? 'cod' ) === 'qr' ? 'sepay' : 'cod';
	$ship  = sanitize_key( $p['shipping'] ?? 'standard' );
	$hcm   = ! empty( $p['hcm'] );

	$err = array();
	if ( mb_strlen( $name ) < 2 ) $err[] = 'Vui lòng nhập họ tên.';
	if ( ! preg_match( '/^(\+?84|0)(3|5|7|8|9)[0-9]{8}$/', $phone ) ) $err[] = 'Số điện thoại chưa đúng (VD: 0961554122).';
	if ( mb_strlen( $addr ) < 6 ) $err[] = 'Vui lòng nhập địa chỉ nhận hàng.';
	if ( ! $hcm && mb_strlen( $city ) < 2 ) $err[] = 'Vui lòng nhập tỉnh / thành phố.';
	if ( $email && ! is_email( $email ) ) $err[] = 'Email chưa đúng.';
	$items = array();
	foreach ( (array) ( $p['items'] ?? array() ) as $it ) {
		$l = upc_lp_line( $it['id'] ?? 0, $it['color'] ?? '', $it['qty'] ?? 1 );
		if ( is_wp_error( $l ) ) { $err[] = $l->get_error_message(); continue; }
		$items[] = $l;
	}
	if ( ! $items ) $err[] = 'Giỏ hàng đang trống.';
	if ( count( $items ) > 10 ) $err[] = 'Tối đa 10 dòng sản phẩm mỗi đơn.';
	if ( $err ) return new WP_Error( 'invalid', implode( ' ', $err ), array( 'status' => 400 ) );

	try {
		$order = wc_create_order( array( 'created_via' => 'landing-page' ) );
		foreach ( $items as $l ) {
			list( $pid, $vid, $attrs, $qty ) = $l;
			$prod = wc_get_product( $vid ?: $pid );
			if ( ! $prod || ! $prod->is_purchasable() || ! $prod->is_in_stock() ) throw new Exception( 'Sản phẩm #' . $pid . ' tạm hết hàng.' );
			$order->add_product( $prod, $qty, $vid ? array( 'variation' => $attrs ) : array() );
		}
		$parts   = preg_split( '/\s+/u', $name );
		$first   = array_pop( $parts );
		$billing = array(
			'first_name' => $first, 'last_name' => implode( ' ', $parts ), 'phone' => $phone, 'email' => $email,
			'address_1' => $addr, 'city' => $hcm ? 'TP. Hồ Chí Minh' : $city, 'state' => $hcm ? 'HOCHIMINH' : '', 'country' => 'VN',
		);
		$order->set_address( $billing, 'billing' );
		$order->set_address( $billing, 'shipping' );

		// Phí ship theo đúng bảng phí của cửa hàng
		if ( $hcm ) { $fee = 'express' === $ship ? 40000 : 30000; $label = 'express' === $ship ? 'Giao hàng hỏa tốc Nội Thành (Giao trong ngày)' : 'Giao hàng tiêu chuẩn (Giao từ 1 - 2 ngày)'; }
		else { $fee = 45000; $label = 'Toàn Quốc/ Tỉnh khác'; }
		$sl = new WC_Order_Item_Shipping();
		$sl->set_method_title( $label );
		$sl->set_method_id( 'flat_rate' );
		$sl->set_total( $fee );
		$order->add_item( $sl );

		$gws = WC()->payment_gateways()->payment_gateways();
		$order->set_payment_method( isset( $gws[ $pay ] ) ? $gws[ $pay ] : $pay );
		if ( $note ) $order->set_customer_note( $note );
		$order->update_meta_data( '_upc_source', 'landing' );
		$utm = array_intersect_key( (array) ( $p['utm'] ?? array() ), array_flip( array( 'utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'ab' ) ) );
		foreach ( $utm as $k => $v ) $order->update_meta_data( '_upc_' . $k, sanitize_text_field( $v ) );
		$order->calculate_totals();
		$order->add_order_note( 'Đơn tạo từ Landing page (One Page Checkout)' . ( $utm ? ' – ' . http_build_query( $utm ) : '' ) );
		if ( 'cod' === $pay ) {
			$order->update_status( 'processing', 'Thanh toán khi nhận hàng.' );
		} else {
			$order->update_status( 'pending', 'Chờ khách quét mã QR.' );
		}
		wc_reduce_stock_levels( $order->get_id() );
	} catch ( Exception $e ) {
		if ( isset( $order ) && $order->get_id() ) $order->delete( true );
		return new WP_Error( 'order_fail', $e->getMessage(), array( 'status' => 400 ) );
	}
	set_transient( $key, $n + 1, HOUR_IN_SECONDS );
	return array(
		'ok'       => true,
		'order_id' => $order->get_id(),
		'number'   => $order->get_order_number(),
		'total'    => (float) $order->get_total(),
		'payment'  => $pay,
		'redirect' => $order->get_checkout_order_received_url(),
	);
}

/* ---------- 2. Thêm nhiều sản phẩm vào giỏ rồi tới trang thanh toán ---------- */
add_action( 'wp_loaded', function () {
	if ( empty( $_GET['upc_lp_cart'] ) || ! function_exists( 'WC' ) || is_admin() ) return;
	if ( ! WC()->cart ) wc_load_cart();
	foreach ( explode( ',', wp_unslash( $_GET['upc_lp_cart'] ) ) as $chunk ) {
		$a = explode( ':', $chunk );
		$l = upc_lp_line( $a[0] ?? 0, isset( $a[2] ) ? rawurldecode( $a[2] ) : '', $a[3] ?? 1 );
		if ( is_wp_error( $l ) ) continue;
		list( $pid, $vid, $attrs, $qty ) = $l;
		WC()->cart->add_to_cart( $pid, $qty, $vid, $attrs );
	}
	$to = wc_get_checkout_url();
	foreach ( array( 'utm_source', 'utm_medium', 'utm_campaign' ) as $k ) if ( ! empty( $_GET[ $k ] ) ) $to = add_query_arg( $k, sanitize_text_field( wp_unslash( $_GET[ $k ] ) ), $to );
	wp_safe_redirect( $to );
	exit;
}, 25 );
