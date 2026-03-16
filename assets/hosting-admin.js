( function () {
	var el = wp.element.createElement;
	var useState = wp.element.useState;
	var useEffect = wp.element.useEffect;
	var apiFetch = wp.apiFetch;
	var data = window.hostingAdminData || {};

	function StatusCard( props ) {
		return el(
			'div',
			{ className: 'hosting-admin-card' },
			el( 'h2', null, props.label ),
			el( 'div', { className: 'value' }, props.value ),
			props.description
				? el( 'div', { className: 'description' }, props.description )
				: null
		);
	}

	function OverviewPage() {
		var stateArr = useState( null );
		var status = stateArr[0];
		var setStatus = stateArr[1];

		var errorArr = useState( null );
		var error = errorArr[0];
		var setError = errorArr[1];

		useEffect( function () {
			apiFetch( { path: '/hosting/v1/status' } )
				.then( function ( response ) {
					setStatus( response );
				} )
				.catch( function ( err ) {
					setError( err.message || 'Failed to load status.' );
				} );
		}, [] );

		if ( error ) {
			return el(
				'div',
				{ className: 'hosting-admin-notice' },
				el( 'p', null, 'Error: ' + error )
			);
		}

		if ( ! status ) {
			return el(
				'div',
				{ className: 'hosting-admin-loading' },
				'Loading hosting status\u2026'
			);
		}

		return el(
			'div',
			null,
			el(
				'div',
				{ className: 'hosting-admin-notice' },
				el(
					'p',
					null,
					'Welcome to the Hosting Admin. This interface is provided by the ',
					el( 'strong', null, 'Hosting Admin' ),
					' canonical plugin. Hosting providers can hook into ',
					el( 'code', null, 'hosting_admin_menu' ),
					' to add pages and extend the REST API.'
				)
			),
			el(
				'div',
				{ className: 'hosting-admin-cards' },
				el( StatusCard, {
					label: 'PHP Version',
					value: status.php_version,
					description: 'Server PHP runtime version',
				} ),
				el( StatusCard, {
					label: 'WordPress Version',
					value: status.wp_version,
					description: 'Core WordPress version',
				} ),
				el( StatusCard, {
					label: 'Sites',
					value: String( status.site_count ),
					description: status.multisite
						? 'Multisite network'
						: 'Single site',
				} ),
				el( StatusCard, {
					label: 'Web Server',
					value: status.server,
					description: 'Server software',
				} )
			)
		);
	}

	function SitesPage() {
		return el(
			'div',
			{ className: 'hosting-admin-placeholder' },
			el( 'span', { className: 'dashicons dashicons-admin-multisite' } ),
			el( 'h2', null, 'Sites Management' ),
			el(
				'p',
				null,
				'Hosting providers can build site management interfaces here by hooking into the REST API.'
			)
		);
	}

	function PHPPage() {
		return el(
			'div',
			{ className: 'hosting-admin-placeholder' },
			el( 'span', { className: 'dashicons dashicons-editor-code' } ),
			el( 'h2', null, 'PHP Configuration' ),
			el(
				'p',
				null,
				'PHP version switching, extensions, and configuration management.'
			)
		);
	}

	function SettingsPage() {
		return el(
			'div',
			{ className: 'hosting-admin-placeholder' },
			el( 'span', { className: 'dashicons dashicons-admin-generic' } ),
			el( 'h2', null, 'Hosting Settings' ),
			el( 'p', null, 'Hosting provider settings and configuration.' )
		);
	}

	function App() {
		var page = data.page || 'hosting-overview';

		var pages = {
			'hosting-overview': { title: 'Hosting Overview', component: OverviewPage },
			'hosting-sites': { title: 'Sites', component: SitesPage },
			'hosting-php': { title: 'PHP', component: PHPPage },
			'hosting-settings': { title: 'Settings', component: SettingsPage },
		};

		var current = pages[ page ] || pages['hosting-overview'];

		return el(
			'div',
			null,
			el(
				'div',
				{ className: 'hosting-admin-header' },
				el( 'h1', null, current.title )
			),
			el( current.component )
		);
	}

	var container = document.getElementById( 'hosting-admin-app' );
	if ( container ) {
		wp.element.render( el( App ), container );
	}
} )();
