<script>
	import ToolLogo from '#lib/components/ToolLogo.svelte';
	import { coverFor } from './covers.js';

	let { item, eager = false, intro = false } = $props();

	const cover = $derived(coverFor(item));
	const tags = $derived(
		(item.label ?? '')
			.split('·')
			.map((t) => t.trim())
			.filter(Boolean)
	);

	// the main tool behind each project, from its tags
	const toolFor = (label = '', title = '') => {
		const s = `${label} ${title}`.toLowerCase();
		if (s.includes('salesforce')) return 'salesforce';
		if (s.includes('n8n')) return 'n8n';
		if (s.includes('hubspot')) return 'hubspot';
		if (s.includes('video') || s.includes('multilingual')) return 'make';
		if (s.includes('supabase')) return 'supabase';
		return null;
	};
	const tool = $derived(toolFor(item.label, item.title));
</script>

<a href="/case-studies/{item.slug}" class="card" data-cursor="View case study">
	<div class="frame">
		{#if item.stat}
			<span class="badge">{item.stat}</span>
		{/if}
		{#if cover}
			<img src={cover} alt="" data-vt="cover" loading={eager ? 'eager' : 'lazy'} />
		{:else}
			<div class="panel">
				<p class="panel-title">{item.title}</p>
				<p class="panel-intro">{item.introduction}</p>
			</div>
		{/if}
	</div>
	<p class="cap">
		<span class="ico" aria-hidden="true">
			{#if tool}<ToolLogo name={tool} class="size-3.5" />{:else}<svg viewBox="0 0 24 24"
					><path fill="currentColor" d="M14.5 2 5 13.5h5.2L9 22l10-12h-5.6L14.5 2Z" /></svg
				>{/if}
		</span>
		<span class="t" data-vt="title">{item.title}</span>
		<span class="sep">/</span>
		<span class="k">{tags[0] ?? 'Case study'}</span>
	</p>
	{#if intro}<p class="card-intro">{item.introduction}</p>{/if}
</a>
