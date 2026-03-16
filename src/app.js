import {
	createRootRoute,
	createRoute,
	createRouter,
	createHashHistory,
	RouterProvider,
	Outlet,
} from '@tanstack/react-router';
import Sidebar from './components/sidebar';
import Overview from './pages/overview';
import Placeholder from './pages/placeholder';

const rootRoute = createRootRoute( {
	component: function Layout() {
		return (
			<div className="hosting-layout">
				<Sidebar />
				<main className="hosting-main">
					<Outlet />
				</main>
			</div>
		);
	},
} );

const overviewRoute = createRoute( {
	getParentRoute: () => rootRoute,
	path: '/',
	component: Overview,
} );

const deploymentsRoute = createRoute( {
	getParentRoute: () => rootRoute,
	path: '/deployments',
	component: () => (
		<Placeholder
			title="Deployments"
			description="Deploy code changes to your site."
			icon="deployments"
		/>
	),
} );

const performanceRoute = createRoute( {
	getParentRoute: () => rootRoute,
	path: '/performance',
	component: () => (
		<Placeholder
			title="Performance"
			description="Monitor and optimize your site performance."
			icon="performance"
		/>
	),
} );

const monitoringRoute = createRoute( {
	getParentRoute: () => rootRoute,
	path: '/monitoring',
	component: () => (
		<Placeholder
			title="Monitoring"
			description="Uptime monitoring and alerting."
			icon="monitoring"
		/>
	),
} );

const logsRoute = createRoute( {
	getParentRoute: () => rootRoute,
	path: '/logs',
	component: () => (
		<Placeholder
			title="Logs"
			description="View PHP, web server, and application logs."
			icon="logs"
		/>
	),
} );

const scanRoute = createRoute( {
	getParentRoute: () => rootRoute,
	path: '/scan',
	component: () => (
		<Placeholder
			title="Scan"
			description="Security scanning and threat detection."
			icon="scan"
		/>
	),
} );

const backupsRoute = createRoute( {
	getParentRoute: () => rootRoute,
	path: '/backups',
	component: () => (
		<Placeholder
			title="Backups"
			description="Manage site backups and restore points."
			icon="backups"
		/>
	),
} );

const domainsRoute = createRoute( {
	getParentRoute: () => rootRoute,
	path: '/domains',
	component: () => (
		<Placeholder
			title="Domains"
			description="Manage domains and DNS settings."
			icon="domains"
		/>
	),
} );

const settingsRoute = createRoute( {
	getParentRoute: () => rootRoute,
	path: '/settings',
	component: () => (
		<Placeholder
			title="Settings"
			description="Hosting configuration and site settings."
			icon="settings"
		/>
	),
} );

const routeTree = rootRoute.addChildren( [
	overviewRoute,
	deploymentsRoute,
	performanceRoute,
	monitoringRoute,
	logsRoute,
	scanRoute,
	backupsRoute,
	domainsRoute,
	settingsRoute,
] );

const hashHistory = createHashHistory();

const router = createRouter( {
	routeTree,
	history: hashHistory,
} );

export default function App() {
	return <RouterProvider router={ router } />;
}
