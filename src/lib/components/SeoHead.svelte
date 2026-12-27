<script lang="ts">
	import { SITE_NAME, SITE_URL } from '#lib/projects.ts';

	interface Props {
		title: string;
		description: string;
		path?: string;
	}

	let { title, description, path = '/' }: Props = $props();

	const ogImageUrl = `${SITE_URL}/amqdn-bubble.png`;

	let fullTitle = $derived(`${SITE_NAME} | ${title}`);
	let canonicalUrl = $derived(`${SITE_URL}${path === '/' ? '' : path}`);
</script>

<svelte:head>
	<title>{fullTitle}</title>
	<meta name="description" content={description} />
	<meta property="og:title" content={fullTitle} />
	<meta property="og:description" content={description} />
	<meta property="og:type" content="website" />
	<meta property="og:url" content={canonicalUrl} />
	<meta property="og:image" content={ogImageUrl} />
	<meta name="twitter:card" content="summary" />
	<meta name="twitter:title" content={fullTitle} />
	<meta name="twitter:description" content={description} />
	<meta name="twitter:image" content={ogImageUrl} />
</svelte:head>
