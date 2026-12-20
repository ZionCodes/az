<script>
	let { options, active = $bindable(null) } = $props();
</script>

<div class="pills-row" role="group" aria-label="Filter">
	{#each options as o (o.key)}
		<button
			type="button"
			class="fpill"
			aria-pressed={active === o.key}
			onclick={() => (active = active === o.key ? null : o.key)}
		>
			<span class="face" style:background={o.color} aria-hidden="true"><i></i><i></i></span>
			{o.label}
		</button>
	{/each}
</div>

<style>
	.pills-row {
		display: flex;
		flex-wrap: wrap;
		gap: 8px;
		margin-top: 36px;
	}
	.fpill {
		display: inline-flex;
		align-items: center;
		gap: 9px;
		padding: 7px 15px 7px 8px;
		border-radius: 999px;
		border: 0;
		background: var(--z-card);
		color: var(--z-ink);
		font: inherit;
		font-size: 14px;
		cursor: pointer;
		transition:
			background 0.2s,
			box-shadow 0.2s,
			transform 0.2s cubic-bezier(0.2, 0, 0, 1);
	}
	.fpill:active {
		transform: scale(0.95);
	}
	.fpill:hover {
		background: var(--z-line);
	}
	.fpill[aria-pressed='true'] {
		background: var(--z-bg);
		box-shadow: inset 0 0 0 1.5px var(--z-ink);
	}
	.face {
		width: 22px;
		height: 22px;
		border-radius: 7px;
		display: inline-flex;
		align-items: center;
		justify-content: center;
		gap: 3px;
	}
	.face i {
		width: 3px;
		height: 6px;
		border-radius: 2px;
		background: #fff;
	}
</style>
