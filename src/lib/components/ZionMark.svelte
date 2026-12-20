<script>
	let { class: className = '' } = $props();
	const id = 'zm-' + Math.random().toString(36).slice(2, 8);
</script>

<!-- ZION. in block letters: solid rounded blocks with rounded cuts -->
<svg class={className} viewBox="0 0 250 60" role="img" aria-label="Zion">
	<mask {id}>
		<g stroke="#000" stroke-width="6" stroke-linejoin="round">
			<rect x="0" width="60" height="60" rx="11" fill="#fff" stroke="none" />
			<polygon points="-6,20 31,20 6,40 -6,40" fill="#000" />
			<polygon points="66,40 29,40 54,20 66,20" fill="#000" />

			<rect x="68" width="22" height="60" rx="8" fill="#fff" stroke="none" />

			<rect x="98" width="60" height="60" rx="11" fill="#fff" stroke="none" />
			<rect x="119" y="19" width="18" height="22" rx="6" fill="#000" stroke="none" />

			<rect x="166" width="60" height="60" rx="11" fill="#fff" stroke="none" />
			<polygon points="194,-6 206,-6 206,32" fill="#000" />
			<polygon points="186,28 186,66 198,66" fill="#000" />

			<rect x="234" y="44" width="16" height="16" rx="5" fill="#fff" stroke="none" />
		</g>
	</mask>
	<rect width="250" height="60" fill="currentColor" mask="url(#{id})" />
</svg>
