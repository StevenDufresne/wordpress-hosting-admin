import { useState, useEffect } from 'react';
import apiFetch from '@wordpress/api-fetch';

function StatusCard( { label, value, description } ) {
	return (
		<div className="hosting-card">
			<div className="hosting-card-label">{ label }</div>
			<div className="hosting-card-value">{ value }</div>
			{ description && (
				<div className="hosting-card-desc">{ description }</div>
			) }
		</div>
	);
}

export default function Overview() {
	const [ status, setStatus ] = useState( null );

	useEffect( () => {
		apiFetch( { path: '/hosting/v1/status' } ).then( setStatus );
	}, [] );

	if ( ! status ) {
		return <div className="hosting-loading">Loading…</div>;
	}

	const siteData = window.hostingAdminData || {};

	return (
		<div className="hosting-overview">
			<div className="hosting-overview-header">
				<div>
					<h1>{ siteData.siteName || 'My Site' }</h1>
					<span className="hosting-overview-meta">
						WordPress { status.wp_version } · PHP{ ' ' }
						{ status.php_version } · { status.server }
					</span>
				</div>
			</div>

			<div className="hosting-overview-grid">
				<StatusCard
					label="VISIBILITY"
					value="Public"
					description="Anyone can view your site"
				/>
				<StatusCard
					label="PHP VERSION"
					value={ status.php_version }
					description="Server runtime"
				/>
				<StatusCard
					label="WORDPRESS"
					value={ status.wp_version }
					description="Core version"
				/>
			</div>

			<div className="hosting-overview-grid hosting-overview-grid--2">
				<StatusCard
					label="LAST BACKUP"
					value="23 mins ago"
					description="Today at 7:00 AM"
				/>
				<StatusCard
					label="LAST SCAN"
					value="No threats found"
					description="Scanned 1 hr ago"
				/>
			</div>
		</div>
	);
}
