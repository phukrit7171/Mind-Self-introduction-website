<script lang="ts">
	import { i18n, translations } from '$lib/i18n.svelte';

	let t = $derived(translations[i18n.locale]);

	let skillCards = $derived([
		{
			key: 'carving' as const,
			data: t.skills.carving
		},
		{
			key: 'flowers' as const,
			data: t.skills.flowers
		},
		{
			key: 'cooking' as const,
			data: t.skills.cooking
		}
	]);
</script>

<svelte:head>
	<title>{t.meta_title}</title>
	<meta name="description" content={t.meta_description} />
</svelte:head>

<!-- Hero Section -->
<section class="hero">
	<div class="avatar-container">
		<div class="avatar-glow"></div>
		<img
			src="/images/mind-portrait.jpg"
			alt="มัลลิกา อินทร์ทรัพย์ (Mind)"
			class="avatar-img"
			loading="eager"
		/>
		<span class="avatar-badge">{t.badge}</span>
	</div>

	<p class="hello">{t.hello}</p>
	<h1 class="name">{t.name}</h1>
	<p class="nickname">
		<span class="nickname-label">{t.nickname_label}</span>
		<span class="nickname-value">{t.nickname}</span>
	</p>
	<span class="role">{t.role}</span>
	<p class="tagline">{t.tagline}</p>
</section>

<!-- About & Story Section -->
<section class="section about-section" aria-labelledby="about-title">
	<h2 id="about-title" class="section-title">{t.about_title}</h2>
	<p class="section-subtitle">{t.about_subtitle}</p>

	<div class="about-card">
		<p class="about-lead">{t.about_lead}</p>
		<div class="about-body">
			{#each t.about_paragraphs as paragraph}
				<p>{paragraph}</p>
			{/each}
		</div>

		<!-- Philosophy Callout -->
		<div class="philosophy-box">
			<div class="philosophy-header">
				<svg class="philosophy-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
					<path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
				</svg>
				<h3 class="philosophy-title">{t.philosophy_title}</h3>
			</div>
			<blockquote class="philosophy-quote">"{t.philosophy_quote}"</blockquote>
			<p class="philosophy-text">{t.philosophy_text}</p>
		</div>
	</div>
</section>

<!-- Skills / Craft Pillars Section -->
<section class="section" aria-labelledby="skills-title">
	<h2 id="skills-title" class="section-title">{t.skills_title}</h2>
	<p class="section-subtitle">{t.skills_subtitle}</p>

	<div class="skills-grid">
		{#each skillCards as card (card.key)}
			<article class="skill-card">
				<div class="skill-media">
					<img
						src={card.data.image}
						alt={card.data.imageAlt}
						class="skill-image"
						loading="lazy"
					/>
					<div class="skill-media-overlay"></div>
				</div>

				<div class="skill-content">
					<span class="skill-subtitle-tag">{card.data.subtitle}</span>
					<h3 class="skill-title">{card.data.title}</h3>
					<p class="skill-desc">{card.data.description}</p>

					<div class="highlights-container">
						<span class="highlights-label">จุดเด่น / Highlights:</span>
						<ul class="highlights-list">
							{#each card.data.highlights as highlight}
								<li>{highlight}</li>
							{/each}
						</ul>
					</div>
				</div>
			</article>
		{/each}
	</div>
</section>

<!-- Visual Portfolio & Reference Images Section -->
<section class="section" aria-labelledby="gallery-title">
	<h2 id="gallery-title" class="section-title">{t.gallery_title}</h2>
	<p class="section-subtitle">{t.gallery_subtitle}</p>

	<div class="gallery-grid">
		{#each t.gallery as item (item.title)}
			<div class="gallery-card">
				<div class="gallery-img-wrap">
					<img src={item.image} alt={item.title} class="gallery-img" loading="lazy" />
					<span class="gallery-tag">{item.category}</span>
				</div>
				<div class="gallery-info">
					<h4 class="gallery-name">{item.title}</h4>
					<p class="gallery-desc">{item.description}</p>
				</div>
			</div>
		{/each}
	</div>
</section>

<!-- Quote & Collaboration Section -->
<section class="section quote-section">
	<blockquote class="quote">"{t.quote}"</blockquote>
	<div class="contact-box">
		<h3 class="contact-title">{t.contact_title}</h3>
		<p class="contact-subtitle">{t.contact_subtitle}</p>
	</div>
</section>

<style>
	/* Hero */
	.hero {
		text-align: center;
		padding: 2rem 0 1rem;
		display: flex;
		flex-direction: column;
		align-items: center;
	}

	.avatar-container {
		position: relative;
		width: 170px;
		height: 170px;
		margin-bottom: 1.5rem;
	}

	.avatar-glow {
		position: absolute;
		inset: -6px;
		border-radius: 50%;
		background: linear-gradient(135deg, var(--color-theme-1), var(--color-theme-2));
		filter: blur(10px);
		opacity: 0.45;
		z-index: 0;
	}

	.avatar-img {
		position: relative;
		width: 100%;
		height: 100%;
		border-radius: 50%;
		object-fit: cover;
		border: 4px solid #fff;
		box-shadow: 0 10px 25px rgba(0, 0, 0, 0.12);
		z-index: 1;
	}

	.avatar-badge {
		position: absolute;
		bottom: -6px;
		left: 50%;
		transform: translateX(-50%);
		z-index: 2;
		background: #fff;
		color: var(--color-theme-1);
		font-size: 0.72rem;
		font-weight: 700;
		padding: 0.25rem 0.75rem;
		border-radius: 999px;
		white-space: nowrap;
		box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
		border: 1px solid rgba(217, 85, 108, 0.2);
	}

	.hello {
		margin: 0;
		font-size: 0.95rem;
		letter-spacing: 0.2em;
		text-transform: uppercase;
		color: var(--color-theme-1);
		font-weight: 600;
	}

	.name {
		margin: 0.5rem 0 0;
		font-size: clamp(2rem, 5vw, 2.75rem);
		font-weight: 700;
		line-height: 1.2;
	}

	.nickname {
		margin: 0.5rem 0 0;
		font-size: 1.1rem;
	}

	.nickname-label {
		opacity: 0.65;
	}

	.nickname-value {
		font-weight: 700;
		color: var(--color-theme-1);
		margin-left: 0.35rem;
	}

	.role {
		display: inline-block;
		margin-top: 1rem;
		padding: 0.45rem 1.25rem;
		background: rgba(255, 255, 255, 0.85);
		border: 1px solid var(--color-theme-1);
		color: var(--color-theme-1);
		border-radius: 999px;
		font-size: 0.85rem;
		font-weight: 600;
		letter-spacing: 0.03em;
		box-shadow: 0 2px 8px rgba(217, 85, 108, 0.12);
	}

	.tagline {
		margin: 1.25rem auto 0;
		max-width: 36rem;
		font-size: 1.05rem;
		line-height: 1.6;
		opacity: 0.85;
	}

	/* Sections */
	.section {
		margin-top: 4.5rem;
		text-align: center;
	}

	.section-title {
		font-size: 1.75rem;
		font-weight: 700;
		margin: 0 0 0.4rem;
		color: #1a1a1a;
	}

	.section-subtitle {
		margin: 0 0 2rem;
		font-size: 1rem;
		opacity: 0.75;
	}

	/* About Section */
	.about-card {
		max-width: 46rem;
		margin: 0 auto;
		text-align: left;
		background: rgba(255, 255, 255, 0.7);
		backdrop-filter: blur(12px);
		border: 1px solid rgba(255, 255, 255, 0.9);
		border-radius: 1.25rem;
		padding: 2rem 2.25rem;
		box-shadow: 0 10px 30px rgba(0, 0, 0, 0.04);
	}

	.about-lead {
		font-size: 1.15rem;
		line-height: 1.65;
		font-weight: 600;
		color: var(--color-theme-1);
		margin: 0 0 1.25rem;
		border-left: 3px solid var(--color-theme-1);
		padding-left: 1rem;
	}

	.about-body p {
		font-size: 1rem;
		line-height: 1.75;
		margin: 0 0 1rem;
		opacity: 0.88;
	}

	/* Philosophy Box */
	.philosophy-box {
		margin-top: 2rem;
		padding: 1.5rem;
		border-radius: 1rem;
		background: linear-gradient(135deg, rgba(217, 85, 108, 0.08), rgba(122, 90, 166, 0.08));
		border: 1px dashed rgba(217, 85, 108, 0.35);
	}

	.philosophy-header {
		display: flex;
		align-items: center;
		gap: 0.5rem;
		margin-bottom: 0.75rem;
	}

	.philosophy-icon {
		width: 20px;
		height: 20px;
		stroke: var(--color-theme-1);
	}

	.philosophy-title {
		font-size: 1rem;
		font-weight: 700;
		margin: 0;
		color: var(--color-theme-1);
	}

	.philosophy-quote {
		margin: 0 0 0.75rem;
		font-style: italic;
		font-weight: 600;
		font-size: 1.05rem;
		color: #2c2c2c;
	}

	.philosophy-text {
		margin: 0;
		font-size: 0.95rem;
		line-height: 1.65;
		opacity: 0.85;
	}

	/* Skills / Craft Pillars */
	.skills-grid {
		display: grid;
		grid-template-columns: repeat(auto-fit, minmax(17rem, 1fr));
		gap: 1.75rem;
		text-align: left;
	}

	.skill-card {
		display: flex;
		flex-direction: column;
		border-radius: 1.25rem;
		background: rgba(255, 255, 255, 0.75);
		border: 1px solid rgba(0, 0, 0, 0.06);
		overflow: hidden;
		transition:
			transform 0.25s ease,
			box-shadow 0.25s ease;
		box-shadow: 0 4px 16px rgba(0, 0, 0, 0.04);
	}

	.skill-card:hover {
		transform: translateY(-6px);
		box-shadow: 0 16px 32px rgba(0, 0, 0, 0.09);
	}

	.skill-media {
		position: relative;
		width: 100%;
		height: 200px;
		overflow: hidden;
		background: #f0eae8;
	}

	.skill-image {
		width: 100%;
		height: 100%;
		object-fit: cover;
		transition: transform 0.4s ease;
	}

	.skill-card:hover .skill-image {
		transform: scale(1.05);
	}

	.skill-content {
		padding: 1.5rem;
		display: flex;
		flex-direction: column;
		flex: 1;
	}

	.skill-subtitle-tag {
		font-size: 0.75rem;
		font-weight: 700;
		text-transform: uppercase;
		letter-spacing: 0.08em;
		color: var(--color-theme-1);
		margin-bottom: 0.4rem;
	}

	.skill-title {
		margin: 0 0 0.75rem;
		font-size: 1.2rem;
		font-weight: 700;
		line-height: 1.35;
		color: #1a1a1a;
	}

	.skill-desc {
		margin: 0 0 1.25rem;
		font-size: 0.95rem;
		line-height: 1.6;
		opacity: 0.85;
		flex: 1;
	}

	.highlights-container {
		margin-top: auto;
		padding-top: 1rem;
		border-top: 1px solid rgba(0, 0, 0, 0.06);
	}

	.highlights-label {
		display: block;
		font-size: 0.8rem;
		font-weight: 600;
		opacity: 0.7;
		margin-bottom: 0.5rem;
	}

	.highlights-list {
		display: flex;
		flex-wrap: wrap;
		gap: 0.4rem;
		margin: 0;
		padding: 0;
		list-style: none;
	}

	.highlights-list li {
		padding: 0.3rem 0.65rem;
		font-size: 0.78rem;
		border-radius: 999px;
		background: rgba(217, 85, 108, 0.08);
		color: var(--color-theme-1);
		font-weight: 500;
		border: 1px solid rgba(217, 85, 108, 0.15);
	}

	/* Gallery / Reference Grid */
	.gallery-grid {
		display: grid;
		grid-template-columns: repeat(auto-fit, minmax(13.5rem, 1fr));
		gap: 1.25rem;
		text-align: left;
	}

	.gallery-card {
		background: rgba(255, 255, 255, 0.8);
		border-radius: 1rem;
		overflow: hidden;
		border: 1px solid rgba(0, 0, 0, 0.06);
		box-shadow: 0 4px 12px rgba(0, 0, 0, 0.04);
		transition: transform 0.2s ease;
	}

	.gallery-card:hover {
		transform: translateY(-4px);
	}

	.gallery-img-wrap {
		position: relative;
		width: 100%;
		height: 150px;
	}

	.gallery-img {
		width: 100%;
		height: 100%;
		object-fit: cover;
	}

	.gallery-tag {
		position: absolute;
		top: 0.6rem;
		left: 0.6rem;
		background: rgba(0, 0, 0, 0.6);
		backdrop-filter: blur(4px);
		color: #fff;
		font-size: 0.7rem;
		padding: 0.2rem 0.55rem;
		border-radius: 999px;
		font-weight: 600;
	}

	.gallery-info {
		padding: 1rem;
	}

	.gallery-name {
		margin: 0 0 0.35rem;
		font-size: 0.95rem;
		font-weight: 700;
	}

	.gallery-desc {
		margin: 0;
		font-size: 0.82rem;
		line-height: 1.45;
		opacity: 0.75;
	}

	/* Quote & Contact */
	.quote-section {
		margin-top: 5rem;
	}

	.quote {
		font-size: 1.35rem;
		font-style: italic;
		color: var(--color-theme-1);
		max-width: 38rem;
		margin: 0 auto 3rem;
		line-height: 1.6;
		font-weight: 500;
	}

	.contact-box {
		background: rgba(255, 255, 255, 0.6);
		border-radius: 1.25rem;
		padding: 2rem;
		max-width: 36rem;
		margin: 0 auto;
		border: 1px solid rgba(0, 0, 0, 0.05);
	}

	.contact-title {
		margin: 0 0 0.5rem;
		font-size: 1.25rem;
		font-weight: 700;
	}

	.contact-subtitle {
		margin: 0;
		font-size: 0.95rem;
		opacity: 0.8;
	}
</style>
