// Real client quotes only. The Testimonials section stays hidden while this
// list is empty and appears once the first entry is added.
// Shape: { quote, name, role?, company, highlight?, result?, href?, avatar? }
// href without result shows a "Read the case study" link.
// Leave out role for an anonymous client: the initials badge is then hidden.
export const testimonials = [
	{
		quote:
			'Zion is incredibly responsive, proactive, and someone I trust completely with my technical infrastructure. As a medical practitioner, I needed a way to share patient education across four languages without spending hours on editing or risking inaccuracies in medical terminology. Zion built an intuitive system where I simply approve the script and upload my audio and slides—everything else runs automatically. Even with complex technical challenges, his communication was always fast, clear, and reliable. I couldn’t recommend him more highly.',
		highlight: 'everything else runs automatically.',
		name: 'Independent Medical Practitioner',
		company: 'Japan',
		href: '/case-studies/multilingual-video-podcast-pipeline'
	}
];
