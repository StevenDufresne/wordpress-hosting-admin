import { Link, useRouterState } from '@tanstack/react-router';

const navItems = [
	{ to: '/', label: 'Overview', icon: 'overview' },
	{ to: '/deployments', label: 'Deployments', icon: 'deployments' },
	{ to: '/performance', label: 'Performance', icon: 'performance' },
	{ to: '/monitoring', label: 'Monitoring', icon: 'monitoring' },
	{ to: '/logs', label: 'Logs', icon: 'logs', expandable: true },
	{ to: '/scan', label: 'Scan', icon: 'scan', expandable: true },
	{ to: '/backups', label: 'Backups', icon: 'backups' },
	{ to: '/domains', label: 'Domains', icon: 'domains' },
	{ to: '/settings', label: 'Settings', icon: 'settings' },
];

const icons = {
	overview: (
		<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
			<rect x="3" y="3" width="7" height="7" rx="1" />
			<rect x="14" y="3" width="7" height="7" rx="1" />
			<rect x="3" y="14" width="7" height="7" rx="1" />
			<rect x="14" y="14" width="7" height="7" rx="1" />
		</svg>
	),
	deployments: (
		<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
			<polyline points="16 18 22 12 16 6" />
			<polyline points="8 6 2 12 8 18" />
		</svg>
	),
	performance: (
		<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
			<line x1="18" y1="20" x2="18" y2="10" />
			<line x1="12" y1="20" x2="12" y2="4" />
			<line x1="6" y1="20" x2="6" y2="14" />
		</svg>
	),
	monitoring: (
		<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
			<polyline points="22 12 18 12 15 21 9 3 6 12 2 12" />
		</svg>
	),
	logs: (
		<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
			<line x1="8" y1="6" x2="21" y2="6" />
			<line x1="8" y1="12" x2="21" y2="12" />
			<line x1="8" y1="18" x2="21" y2="18" />
			<line x1="3" y1="6" x2="3.01" y2="6" />
			<line x1="3" y1="12" x2="3.01" y2="12" />
			<line x1="3" y1="18" x2="3.01" y2="18" />
		</svg>
	),
	scan: (
		<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
			<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
		</svg>
	),
	backups: (
		<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
			<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
			<polyline points="7 10 12 15 17 10" />
			<line x1="12" y1="15" x2="12" y2="3" />
		</svg>
	),
	domains: (
		<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
			<circle cx="12" cy="12" r="10" />
			<line x1="2" y1="12" x2="22" y2="12" />
			<path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
		</svg>
	),
	settings: (
		<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
			<circle cx="12" cy="12" r="3" />
			<path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z" />
		</svg>
	),
	chevron: (
		<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
			<polyline points="6 9 12 15 18 9" />
		</svg>
	),
};

function SiteInfo() {
	const siteData = window.hostingAdminData || {};
	const siteName = siteData.siteName || 'My Site';
	const siteUrl = siteData.siteUrl || '';

	return (
		<div className="hosting-sidebar-site">
			<div className="hosting-sidebar-site-avatar">
				{ siteName.charAt( 0 ).toUpperCase() }
			</div>
			<div className="hosting-sidebar-site-info">
				<div className="hosting-sidebar-site-name">{ siteName }</div>
				{ siteUrl && (
					<a
						className="hosting-sidebar-site-url"
						href={ siteUrl }
						target="_blank"
						rel="noopener noreferrer"
					>
						{ siteUrl.replace( /^https?:\/\//, '' ) }
						<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
							<path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
							<polyline points="15 3 21 3 21 9" />
							<line x1="10" y1="14" x2="21" y2="3" />
						</svg>
					</a>
				) }
			</div>
		</div>
	);
}

function EnvironmentBadge() {
	return (
		<div className="hosting-sidebar-env">
			<span className="hosting-sidebar-env-dot" />
			Production
		</div>
	);
}

export default function Sidebar() {
	const routerState = useRouterState();
	const currentPath = routerState.location.pathname;

	return (
		<aside className="hosting-sidebar">
			<div className="hosting-sidebar-brand">WordPress.com</div>

			<SiteInfo />
			<EnvironmentBadge />

			<nav className="hosting-sidebar-nav">
				<ul>
					{ navItems.map( ( item ) => {
						const isActive =
							item.to === '/'
								? currentPath === '/'
								: currentPath.startsWith( item.to );

						return (
							<li key={ item.to }>
								<Link
									to={ item.to }
									className={
										'hosting-sidebar-link' +
										( isActive
											? ' hosting-sidebar-link--active'
											: '' )
									}
								>
									<span className="hosting-sidebar-link-icon">
										{ icons[ item.icon ] }
									</span>
									<span className="hosting-sidebar-link-label">
										{ item.label }
									</span>
									{ item.expandable && (
										<span className="hosting-sidebar-link-chevron">
											{ icons.chevron }
										</span>
									) }
								</Link>
							</li>
						);
					} ) }
				</ul>
			</nav>
		</aside>
	);
}
