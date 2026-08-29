import { browser } from '$app/environment';

export type Locale = 'th' | 'en';

export interface CraftDetail {
	title: string;
	subtitle: string;
	description: string;
	highlights: string[];
	image: string;
	imageAlt: string;
}

export interface GalleryItem {
	title: string;
	category: string;
	description: string;
	image: string;
}

interface Dict {
	meta_title: string;
	meta_description: string;
	hello: string;
	name: string;
	nickname_label: string;
	nickname: string;
	tagline: string;
	role: string;
	badge: string;
	about_title: string;
	about_subtitle: string;
	about_lead: string;
	about_paragraphs: string[];
	philosophy_title: string;
	philosophy_quote: string;
	philosophy_text: string;
	skills_title: string;
	skills_subtitle: string;
	skills: {
		carving: CraftDetail;
		flowers: CraftDetail;
		cooking: CraftDetail;
	};
	gallery_title: string;
	gallery_subtitle: string;
	gallery: GalleryItem[];
	quote: string;
	contact_title: string;
	contact_subtitle: string;
	footer_text: string;
	switch_to: string;
	aria_label: string;
}

const th: Dict = {
	meta_title: 'มัลลิกา อินทร์ทรัพย์ (มายด์) | ศิลปะงานฝีมือ การแกะสลัก ดอกไม้ และอาหารไทย',
	meta_description:
		'ทำความรู้จักกับ มัลลิกา อินทร์ทรัพย์ (มายด์) ศิลปินช่างฝีมือผู้หลงใหลในศิลปะการแกะสลักผักผลไม้ไทย การจัดดอกไม้พฤกษศาสตร์ และการสร้างสรรค์อาหาร-ขนมไทยโบราณและเบเกอรี่',
	hello: 'สวัสดีค่ะ ฉันชื่อ',
	name: 'มัลลิกา อินทร์ทรัพย์',
	nickname_label: 'หรือเรียกฉันว่า',
	nickname: 'มายด์ (Mind)',
	tagline: 'ผสานความประณีตแห่งศิลปวัฒนธรรมไทยเข้ากับสุนทรียศาสตร์ร่วมสมัยด้วยหัวใจและสองมือ',
	role: 'ช่างแกะสลักวิจิตรศิลป์ • นักออกแบบจัดดอกไม้ • เชฟขนมไทย & เบเกอรี่',
	badge: 'งานฝีมือ & ศิลปะการสร้างสรรค์',
	about_title: 'เรื่องราวของ "มายด์"',
	about_subtitle: 'การเดินทางของความหลงใหล สมาธิ และศิลปะแห่งความประณีต',
	about_lead:
		'มัลลิกา หรือ "มายด์" คือศิลปินช่างฝีมือและนักสร้างสรรค์อาหารผู้เชื่อมั่นว่า ทุกรายละเอียดเล็กๆ ล้วนมีชีวิตและเรื่องราวซ่อนอยู่',
	about_paragraphs: [
		'ตั้งแต่เยาว์วัย มายด์มีความผูกพันและหลงใหลในเสน่ห์ของงานฝีมือไทยดั้งเดิม การได้จับมีดแกะสลัก เล็มกลีบดอกไม้ และสัมผัสความหอมละมุนของแป้งและกะทิในครัวไทย ทำให้มายด์ค้นพบว่า ศิลปะไม่ได้อยู่แค่ในผืนผ้าใบ แต่อยู่ในวิถีชีวิต อาหาร และธรรมชาติรอบตัว',
		'ด้วยความมุ่งมั่นและใจรัก มายด์ได้ฝึกฝนทักษะการแกะสลักผักผลไม้ขั้นสูง (ศิลปะโบราณชั้นสูงของไทย) การจัดดอกไม้ที่เน้นความกลมกลืนตามธรรมชาติ ตลอดจนการทำขนมไทยมงคล อาหารไทยต้นตำรับ และเบเกอรี่สมัยใหม่ ทุกชิ้นงานคือผลลัพธ์ของความเพียร ความใจเย็น และความรักที่อยากส่งต่อความสุขให้แก่ทุกคน'
	],
	philosophy_title: 'ปรัชญาการทำงาน (Craft Philosophy)',
	philosophy_quote: 'ศิลปะไม่ใช่เพียงแค่การมองเห็น แต่คือความรู้สึกอบอุ่นในหัวใจที่ส่งผ่านความตั้งใจในทุกรายละเอียด',
	philosophy_text:
		'มายด์มองว่างานฝีมือคือการฝึกสมาธิและความอ่อนโยน เมื่อเราลงมือทำสิ่งใดด้วยจิตใจที่สงบและเปี่ยมด้วยความตั้งใจ งานที่ออกมาจะไม่เพียงแต่งดงามสะกดสายตา แต่ยังมอบพลังบวกและความประทับใจที่ไม่รู้ลืม',
	skills_title: '3 ศาสตร์แห่งความเชี่ยวชาญ',
	skills_subtitle: 'เสาหลักแห่งผลงานสร้างสรรค์ที่มายด์ทุ่มเทพัฒนาอย่างต่อเนื่อง',
	skills: {
		carving: {
			title: 'ศิลปะการแกะสลักผักและผลไม้ไทย',
			subtitle: 'Traditional Thai Fruit & Vegetable Carving',
			description:
				'สืบสานมรดกภูมิปัญญาไทยด้วยมีดแกะสลักเล่มเดียว เนรมิตแตงโม แคนตาลูป มะละกอ และผักหัว ให้กลายเป็นกลีบกุหลาบ ลายกระจัง ลายกนก และช่อดอกไม้อันวิจิตรอ่อนช้อย',
			highlights: ['การแกะสลักแตงโมลวดลายวิจิตร', 'ดอกไม้ประดิษฐ์จากผักผลไม้สด', 'การจัดตกแต่งโต๊ะเสวยและโต๊ะอาหารรับรอง'],
			image: '/images/fruit-carving.jpg',
			imageAlt: 'ผลงานการแกะสลักแตงโมและแคนตาลูปเป็นลวดลายดอกไม้ไทยวิจิตรบรรจง'
		},
		flowers: {
			title: 'การจัดดอกไม้และศิลปะพฤกษศาสตร์',
			subtitle: 'Floral Art & Botanical Styling',
			description:
				'ผสมผสานดอกไม้ไทยที่มีกลิ่นหอมและเอกลักษณ์ เช่น ดอกบัว มะลิ และกล้วยไม้ เข้ากับดอกไม้สากลโทนสีพาสเทล เพื่อสร้างช่อดอกไม้ แจกันประดับ และงานตกแต่งบรรยากาศที่อบอุ่นและมีชีวิตชีวา',
			highlights: ['การจัดดอกไม้สไตล์ Botanical & Contemporary', 'แจกันเซรามิกประดับบรรยากาศ', 'ช่อดอกไม้สำหรับโอกาสพิเศษ'],
			image: '/images/floral-arrangement.jpg',
			imageAlt: 'แจกันดอกไม้สไตล์พฤกษศาสตร์ที่จัดผสมผสานกล้วยไม้ ดอกบัว และกุหลาบอย่างอ่อนหวาน'
		},
		cooking: {
			title: 'การรังสรรค์เบเกอรี่ & ขนมไทยโบราณ',
			subtitle: 'Artisanal Bakery & Royal Thai Desserts',
			description:
				'พิถีพิถันตั้งแต่การคัดสรรวัตถุดิบธรรมชาติ ทั้งใบเตยคั้นสด กะทิอบควันเทียน ไข่แดงเป็ดสด สู่ขนมไทยชาววังรสชาติกลมกล่อม เช่น ลูกชุบ ทองหยิบ ฝอยทอง ขนมชั้น ควบคู่กับขนมอบสไตล์ฝรั่งเศสกรอบนอกนุ่มฉ่ำ',
			highlights: ['ขนมไทยชาววัง (ลูกชุบ, ทองหยิบ, ฝอยทอง, ขนมชั้น)', 'เบเกอรี่อบสด ครัวซองต์ และทาร์ตผลไม้', 'อาหารไทยรสชาติเข้มข้นถึงเครื่อง'],
			image: '/images/thai-dessert-bakery.jpg',
			imageAlt: 'โต๊ะสำรับขนมไทยโบราณ ลูกชุบ ทองหยิบ ฝอยทอง และขนมอบเบเกอรี่หอมกรุ่น'
		}
	},
	gallery_title: 'ภาพผลงาน & ข้อมูลอ้างอิง',
	gallery_subtitle: 'ตัวอย่างผลงานจริงที่สะท้อนถึงเอกลักษณ์ ความประณีต และความตั้งใจของมายด์',
	gallery: [
		{
			title: 'มายด์ (มัลลิกา อินทร์ทรัพย์)',
			category: 'Portrait & Profile',
			description: 'ภาพถ่ายบุคคลและบรรยากาศในสตูดิโอสร้างสรรค์งานฝีมือของมายด์',
			image: '/images/mind-portrait.jpg'
		},
		{
			title: 'วิจิตรศิลป์แกะสลักลายไทย',
			category: 'Fruit Carving Reference',
			description: 'การแกะสลักแตงโมและแคนตาลูปกลีบซ้อนประณีต ลวดลายดอกไม้ไทยโบราณ',
			image: '/images/fruit-carving.jpg'
		},
		{
			title: 'ศิลปะพฤกษศาสตร์ & ดอกไม้บาน',
			category: 'Floral Design Reference',
			description: 'แจกันดอกไม้ผสมผสานดอกบัว กล้วยไม้ และกุหลาบพาสเทล สร้างความผ่อนคลายและสง่างาม',
			image: '/images/floral-arrangement.jpg'
		},
		{
			title: 'สำรับขนมไทย & เบเกอรี่อบสด',
			category: 'Culinary Reference',
			description: 'ลูกชุบผลไม้จิ๋ว ทองหยิบ ฝอยทอง ขนมชั้น และครัวซองต์เนยสดอบใหม่',
			image: '/images/thai-dessert-bakery.jpg'
		}
	],
	quote: 'งานฝีมือคือสะพานเชื่อมระหว่างความอดทน ความงดงาม และความสุขของผู้รับ',
	contact_title: 'ร่วมงาน & ติดต่อ',
	contact_subtitle: 'สนใจสั่งงานแกะสลัก จัดดอกไม้ ขนมไทย หรือร่วมโปรเจกต์พิเศษ สามารถติดต่อมายด์ได้เลยค่ะ',
	footer_text: 'สร้างสรรค์ด้วยความรัก & SvelteKit',
	switch_to: 'EN',
	aria_label: 'เปลี่ยนภาษา'
};

const en: Dict = {
	meta_title: 'Mallika Insup (Mind) | Thai Fruit Carving, Floral Art & Culinary Craft',
	meta_description:
		'Discover Mallika Insup (Mind) — an artisan and culinary creator dedicated to traditional Thai fruit & vegetable carving, botanical floral styling, and handcrafted Thai desserts & artisanal bakery.',
	hello: 'Hello, I am',
	name: 'Mallika Insup',
	nickname_label: 'or you can call me',
	nickname: 'Mind',
	tagline: 'Bridging timeless Thai cultural craftsmanship with contemporary aesthetics through heart, patience, and hands.',
	role: 'Master Carving Artist • Botanical Florist • Thai Patissier & Baker',
	badge: 'Artisan Craftsmanship & Culinary Arts',
	about_title: 'The Story of "Mind"',
	about_subtitle: 'A journey of passion, mindfulness, and the beauty of fine detail',
	about_lead:
		'Mallika, affectionately known to everyone as "Mind", is an artisan craftsperson and culinary artist who believes every small detail carries life, soul, and a heartfelt story.',
	about_paragraphs: [
		'From an early age, Mind felt deeply drawn to the delicate grace of traditional Thai handicrafts. Holding the delicate carving knife, trimming flower stems, and savoring the fragrant aroma of pandan, coconut milk, and jasmine water in a traditional kitchen showed her that true art belongs everywhere in daily life.',
		'Through years of dedicated practice and genuine passion, Mind has mastered high-level Thai fruit and vegetable carving (a revered classical royal art), natural botanical flower arranging, as well as heritage Thai desserts and modern French bakery. Every creation reflects patience, calm mindfulness, and a warm desire to bring delight to everyone who experiences it.'
	],
	philosophy_title: 'Craft Philosophy',
	philosophy_quote: 'Art is not merely what is seen; it is the warmth felt in the heart when care is poured into every single detail.',
	philosophy_text:
		'Mind views craftsmanship as an active meditation. When working with a calm, attentive spirit, the final piece not only captivates the eyes, but also transmits serenity, joy, and lasting memories.',
	skills_title: 'Three Core Pillars of Craft',
	skills_subtitle: 'The signature disciplines that define Mind’s creative world',
	skills: {
		carving: {
			title: 'Traditional Thai Fruit & Vegetable Carving',
			subtitle: 'Classical Royal Heritage Art',
			description:
				'Using a single curved carving knife, Mind transforms watermelons, melons, papayas, and root vegetables into intricate multi-layered floral petals, traditional Kanok patterns, and exquisite centerpieces.',
			highlights: ['Intricate watermelon rose & petal carvings', 'Fresh vegetable floral arrangements', 'Royal reception table centrepieces'],
			image: '/images/fruit-carving.jpg',
			imageAlt: 'Delicate Thai carved watermelon and cantaloupe displaying intricate traditional rose patterns'
		},
		flowers: {
			title: 'Botanical Floral Design & Styling',
			subtitle: 'Floral Art & Atmospheric Styling',
			description:
				'Harmonizing signature Thai botanical elements (lotus buds, jasmine, orchids) with delicate pastel roses and leafy foliage to design graceful bouquets, ceramic vase arrangements, and serene atmospheres.',
			highlights: ['Botanical & contemporary floral styling', 'Handcrafted ceramic floral centerpieces', 'Bespoke event bouquets & styling'],
			image: '/images/floral-arrangement.jpg',
			imageAlt: 'Botanical floral arrangement blending lotus buds, orchids, and pastel roses in a ceramic vase'
		},
		cooking: {
			title: 'Artisanal Bakery & Royal Thai Desserts',
			subtitle: 'Heritage Confectionery & Modern Baking',
			description:
				'From freshly pressed pandan leaves, slow-candied golden egg yolk desserts (Thong Yip, Foi Thong), and miniature glossy Luk Chup fruit sweets to flaky butter croissants and fruit tarts, crafted with utmost precision.',
			highlights: ['Royal Thai sweets (Luk Chup, Thong Yip, Foi Thong, Khanom Chan)', 'Freshly baked French croissants & tarts', 'Fragrant authentic Thai cuisine'],
			image: '/images/thai-dessert-bakery.jpg',
			imageAlt: 'Table presentation of traditional Thai sweets, Luk Chup, golden desserts, and artisan croissants'
		}
	},
	gallery_title: 'Visual Portfolio & Reference Images',
	gallery_subtitle: 'Selected reference photographs illustrating Mind’s signature work and style',
	gallery: [
		{
			title: 'Mind (Mallika Insup)',
			category: 'Portrait & Profile',
			description: 'Portrait of Mind in her creative studio workshop with craft tools and flora.',
			image: '/images/mind-portrait.jpg'
		},
		{
			title: 'Thai Royal Fruit Carving',
			category: 'Fruit Carving Reference',
			description: 'Intricate multi-layered petals and leaves carved into fresh watermelon and melon.',
			image: '/images/fruit-carving.jpg'
		},
		{
			title: 'Botanical Floral Design',
			category: 'Floral Design Reference',
			description: 'Graceful arrangement of lotus buds, orchids, and soft roses in an artisan ceramic vase.',
			image: '/images/floral-arrangement.jpg'
		},
		{
			title: 'Heritage Thai Sweets & Bakery',
			category: 'Culinary Reference',
			description: 'Glossy fruit-shaped Luk Chup, golden strands of Foi Thong, and golden French croissants.',
			image: '/images/thai-dessert-bakery.jpg'
		}
	],
	quote: 'Craftsmanship is the bridge between patience, beauty, and the pure joy of giving.',
	contact_title: 'Let’s Collaborate & Connect',
	contact_subtitle: 'Interested in bespoke fruit carvings, floral styling, Thai desserts, or custom projects? Mind would love to hear from you.',
	footer_text: 'Crafted with love & SvelteKit',
	switch_to: 'ไทย',
	aria_label: 'Switch language'
};

export const translations: Record<Locale, Dict> = { th, en };

// Always starts as 'th' on both server and client to avoid hydration mismatches.
// The stored preference is applied after mount in the layout via an effect.
export const i18n = $state<{ locale: Locale }>({ locale: 'th' });

export function setLocale(next: Locale) {
	i18n.locale = next;
	if (browser) {
		localStorage.setItem('lang', next);
		document.documentElement.lang = next;
	}
}

export function toggleLocale() {
	setLocale(i18n.locale === 'th' ? 'en' : 'th');
}

export function getInitialLocale(): Locale {
	if (!browser) return 'th';
	const stored = localStorage.getItem('lang');
	return stored === 'en' || stored === 'th' ? stored : 'th';
}
