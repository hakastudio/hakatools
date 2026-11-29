import { ToolFaq } from './types';

export interface ToolEnDetails {
  features: string[];
  howToUse: string[];
  faqs: ToolFaq[];
}

export const TOOL_EN_DETAILS: Record<string, ToolEnDetails> = {
  'line-sorter': {
    features: [
      'Remove duplicate lines (Case-sensitive or case-insensitive)',
      'Sort alphabetically (A-Z) and Reverse (Z-A)',
      'Sort by character length (Short to Long / Long to Short)',
      'Remove blank lines & trim whitespace from edges',
      'Instant real-time line count tracking',
    ],
    howToUse: [
      'Paste your list of lines or items into the text area.',
      'Click the desired action button (Remove Duplicates, Sort A-Z, etc.).',
      'Copy the cleaned, sorted list with one click.',
    ],
    faqs: [
      {
        q: 'How many lines can this tool process?',
        a: 'It can process tens of thousands of lines in milliseconds because it executes purely inside your browser JavaScript engine.',
      },
    ],
  },
  'word-counter': {
    features: [
      'Word and character counts (with and without spaces)',
      'Sentence, paragraph, and line counts',
      'Estimated reading time and speaking time',
      'Top keyword density analysis',
      '100% Client-side — text is never uploaded',
    ],
    howToUse: [
      'Type or paste your text into the editor.',
      'Review real-time statistics updated as you type.',
      'Copy statistics or your text with a single click.',
    ],
    faqs: [
      {
        q: 'Is my text safe and private?',
        a: 'Yes, your text never leaves your browser memory. No server communication is involved.',
      },
    ],
  },
  'case-converter': {
    features: [
      'Convert to UPPERCASE, lowercase, and Title Case',
      'Developer cases: camelCase, PascalCase, snake_case, kebab-case',
      'Sentence case and Alternating cAsE',
      'One-click clipboard copy',
    ],
    howToUse: [
      'Paste your text into the input field.',
      'Click the case transformation style you need.',
      'Copy the converted text to your clipboard.',
    ],
    faqs: [
      {
        q: 'Does it support special accented characters?',
        a: 'Yes, standard Unicode UTF-8 accents and multilingual letters are fully supported.',
      },
    ],
  },
  'slug-generator': {
    features: [
      'Clean URL slug generation for SEO',
      'Custom separator support (- or _)',
      'Automatic removal of diacritics and special characters',
      'Lowercase conversion and trimming',
    ],
    howToUse: [
      'Enter an article title, headline, or phrase.',
      'Select your preferred separator character.',
      'Copy the generated slug for your URL structure.',
    ],
    faqs: [
      {
        q: 'Does this strip emojis and symbols?',
        a: 'Yes, punctuation, emojis, and non-URL characters are sanitized automatically.',
      },
    ],
  },
  'lorem-ipsum': {
    features: [
      'Generate paragraphs, sentences, or words',
      'Custom length slider up to 50 items',
      'Optional HTML tag formatting (<p>, <li>)',
      'Classic Latin placeholder vocabulary',
    ],
    howToUse: [
      'Choose whether to generate paragraphs, sentences, or words.',
      'Adjust the count slider to the desired volume.',
      'Click Generate and copy your placeholder text.',
    ],
    faqs: [
      {
        q: 'Can I include HTML paragraph tags directly?',
        a: 'Yes, enable the HTML format toggle to wrap output in <p> tags for quick web mockup use.',
      },
    ],
  },
  'text-diff': {
    features: [
      'Visual side-by-side diff comparison',
      'Additions highlighted in green, deletions in red',
      'Line-by-line and character-level inspection',
      'Fast inline difference calculation',
    ],
    howToUse: [
      'Paste the original text in the left panel.',
      'Paste the modified version in the right panel.',
      'Inspect highlighted additions and removals below.',
    ],
    faqs: [
      {
        q: 'Is there a limit on text length?',
        a: 'It handles large articles and code files smoothly within browser memory limits.',
      },
    ],
  },
  'markdown-previewer': {
    features: [
      'Dual-pane live Markdown preview',
      'GitHub Flavored Markdown (GFM) support',
      'Code syntax blocks, tables, and blockquotes',
      'Export rendered HTML or copy raw text',
    ],
    howToUse: [
      'Type or paste Markdown into the left editor.',
      'See formatted output rendered in the right pane in real time.',
      'Click Copy HTML to use in your website or CMS.',
    ],
    faqs: [
      {
        q: 'Does it support tables and task lists?',
        a: 'Yes, full GitHub Flavored Markdown syntax including tables and checkboxes is supported.',
      },
    ],
  },
  'find-replace': {
    features: [
      'Instant search and replace with live match count',
      'Case-sensitive and whole-word matching options',
      'Regular expression (RegEx) search support',
      'Preserves original formatting and line breaks',
    ],
    howToUse: [
      'Paste your content into the main text box.',
      'Enter the search query and the replacement text.',
      'Click Replace All to apply changes instantly.',
    ],
    faqs: [
      {
        q: 'Can I use Regular Expressions?',
        a: 'Yes, check the RegEx toggle to use full JavaScript regular expression patterns.',
      },
    ],
  },
  'json-formatter': {
    features: [
      'Beautify unformatted or minified JSON with 2 or 4 spaces',
      'Minify JSON to compact single-line string',
      'Strict syntax validation with line/column error pointer',
      '100% private — JSON payloads never leave your browser',
    ],
    howToUse: [
      'Paste your JSON data into the editor.',
      'Click Beautify or Minify to reformat.',
      'Copy the clean JSON or download as a .json file.',
    ],
    faqs: [
      {
        q: 'Is it safe to format sensitive API responses?',
        a: 'Absolutely. HakaTools runs 100% client-side; zero data is transmitted over the internet.',
      },
    ],
  },
  'base64-tool': {
    features: [
      'Encode plain text to Base64 string format',
      'Decode Base64 strings back to UTF-8 plain text',
      'Real-time character and byte counting',
      'Instant clipboard copy and error detection',
    ],
    howToUse: [
      'Enter text or Base64 into the input area.',
      'Click Encode or Decode.',
      'Copy the resulting output instantly.',
    ],
    faqs: [
      {
        q: 'Does it support UTF-8 non-ASCII characters?',
        a: 'Yes, emojis and international characters are properly handled using modern Web APIs.',
      },
    ],
  },
  'url-encoder': {
    features: [
      'Encode special characters using RFC 3986 percent-encoding',
      'Decode percent-encoded URL query parameters back to plain text',
      'One-click swap between encode and decode mode',
      'Supports full URLs or isolated query string values',
    ],
    howToUse: [
      'Paste your URL or parameter string.',
      'Select Encode or Decode.',
      'Copy the sanitized URL string.',
    ],
    faqs: [
      {
        q: 'When should I URL encode query parameters?',
        a: 'Whenever your parameters contain spaces, ampersands, or question marks that could break query parsing.',
      },
    ],
  },
  'jwt-decoder': {
    features: [
      'Decode JWT Header and Payload JSON structures',
      'Human-readable expiration (exp) and issued-at (iat) dates',
      'Visual token expiration countdown status badge',
      '100% Client-Side — private claims never touch any server',
    ],
    howToUse: [
      'Paste your JWT Bearer token into the input box.',
      'Inspect decoded Header and Payload claims below.',
      'Check token expiration status and validity.',
    ],
    faqs: [
      {
        q: 'Is my secret key needed to decode?',
        a: 'No. Base64URL claims can be decoded without the signature secret key, entirely in your browser.',
      },
    ],
  },
  'uuid-generator': {
    features: [
      'Generate cryptographically random UUID v4 identifiers',
      'Bulk batch generation up to 100 UUIDs at once',
      'Uppercase or lowercase output toggle',
      'Optional hyphen removal formatting',
    ],
    howToUse: [
      'Specify the number of UUIDs you want to create.',
      'Choose uppercase or hyphen formatting preferences.',
      'Click Generate and copy all generated IDs.',
    ],
    faqs: [
      {
        q: 'Are these UUIDs cryptographically secure?',
        a: 'Yes, generated using the native crypto.getRandomValues Web API.',
      },
    ],
  },
  'hash-generator': {
    features: [
      'Calculate MD5, SHA-1, SHA-256, and SHA-512 hashes simultaneously',
      'Real-time hash recalculation as you type',
      'Individual copy buttons for each algorithm output',
      'Client-side cryptographic execution',
    ],
    howToUse: [
      'Type or paste your input text into the field.',
      'View generated hash digests across all algorithms below.',
      'Click Copy next to your desired hash format.',
    ],
    faqs: [
      {
        q: 'Can this hash passwords safely?',
        a: 'Hashes are calculated client-side for checksums and verification. For production auth, use salted Argon2/bcrypt.',
      },
    ],
  },
  'css-box-shadow': {
    features: [
      'Visual interactive shadow control sliders',
      'Adjust horizontal/vertical offset, blur, and spread',
      'Inset shadow toggle and color alpha opacity picker',
      'Copy ready-to-use cross-browser CSS code',
    ],
    howToUse: [
      'Adjust sliders to customize your shadow effect.',
      'Preview the live result on the sample box.',
      'Click Copy CSS to paste into your stylesheet.',
    ],
    faqs: [
      {
        q: 'Is the generated CSS compatible with all browsers?',
        a: 'Yes, uses the standard W3C box-shadow CSS3 property supported across all modern browsers.',
      },
    ],
  },
  'html-entity': {
    features: [
      'Encode special characters into HTML entities (&amp;, &lt;, &gt;)',
      'Decode HTML entities back to readable plain text',
      'Named entity and numeric entity format support',
      'Prevents XSS vulnerabilities in web output',
    ],
    howToUse: [
      'Enter raw code or text containing HTML entities.',
      'Click Encode or Decode.',
      'Copy the converted string.',
    ],
    faqs: [
      {
        q: 'Why should I encode HTML entities?',
        a: 'To safely display user content on web pages without triggering browser script execution.',
      },
    ],
  },
  'color-converter': {
    features: [
      'Real-time bidirectional HEX, RGB, HSL, and HSV conversion',
      'Interactive visual color picker and palette presets',
      'WCAG contrast ratio checker for light and dark text',
      'One-click format copying to clipboard',
    ],
    howToUse: [
      'Select a color using the picker or type any code format.',
      'Inspect synchronized values across HEX, RGB, and HSL.',
      'Click Copy next to your preferred color representation.',
    ],
    faqs: [
      {
        q: 'Does it calculate WCAG readability contrast?',
        a: 'Yes, contrast against black and white backgrounds is computed in real time.',
      },
    ],
  },
  'qr-code-generator': {
    features: [
      'Generate QR codes for URLs, plain text, WiFi, and contact data',
      'Customizable error correction levels (L, M, Q, H)',
      'High-resolution PNG image download',
      'Instant dynamic rendering without third-party APIs',
    ],
    howToUse: [
      'Type your URL or message into the content box.',
      'The QR code updates automatically on the screen.',
      'Click Download PNG to save your QR image.',
    ],
    faqs: [
      {
        q: 'Will this QR code ever expire?',
        a: 'No, static QR codes contain data directly in the pattern and never expire.',
      },
    ],
  },
  'image-to-pdf': {
    features: [
      'Batch convert multiple JPG, PNG, and WebP images to a single PDF',
      'Reorder pages with easy drag-and-drop or move buttons',
      'Standard page formats: A4, US Letter, or Image Auto-Fit',
      'Orientation modes: Portrait, Landscape, or Auto',
      '100% Client-side: Your private photos are never uploaded to any server',
    ],
    howToUse: [
      'Drag and drop or select one or multiple photos.',
      'Arrange page order and select your preferred paper format.',
      'Click "Convert & Download PDF" to get your file.',
    ],
    faqs: [
      {
        q: 'Is there a limit on how many images I can merge?',
        a: 'No artificial limits. Because processing runs in your device memory, you can merge dozens of photos quickly.',
      },
    ],
  },
  'word-to-pdf': {
    features: [
      'Convert Word .docx files or rich text directly into standard A4 PDF',
      'Preserves paragraphs, headings, bullet lists, and bold/italic styles',
      'Adjust font style, line spacing, and margin padding',
      '100% local: Confidential documents never leave your computer',
    ],
    howToUse: [
      'Upload a .docx file or paste formatted document text.',
      'Preview extracted text and customize font or spacing if desired.',
      'Click "Generate & Download PDF" to download.',
    ],
    faqs: [
      {
        q: 'Are my confidential documents uploaded to a cloud server?',
        a: 'No. The DOCX XML structure is parsed locally using mammoth.js in your browser memory.',
      },
    ],
  },
  'image-compressor': {
    features: [
      'Compress JPG, PNG, and WebP images to reduce file size',
      'Interactive quality slider with side-by-side visual preview',
      'Custom width and height resizing dimensions',
      'Shows exact KB saved and compression percentage',
    ],
    howToUse: [
      'Upload an image from your device.',
      'Adjust the quality slider and dimension settings.',
      'Click Download to save the optimized image.',
    ],
    faqs: [
      {
        q: 'Does compression happen on a remote server?',
        a: 'No, compression is executed using the HTML5 Canvas API in your browser.',
      },
    ],
  },
  'svg-to-png': {
    features: [
      'Convert SVG vector files or raw SVG code to PNG raster images',
      'Scale multipliers: 1x, 2x, 3x, and 4x for retina displays',
      'Transparent or custom solid background color option',
      'Preserves crisp vector edges at high resolutions',
    ],
    howToUse: [
      'Upload an .svg file or paste raw SVG markup code.',
      'Select your target resolution multiplier and background style.',
      'Click Download PNG to save.',
    ],
    faqs: [
      {
        q: 'Can I export transparent PNGs?',
        a: 'Yes, leave the background transparent to preserve alpha channels.',
      },
    ],
  },
  'placeholder-generator': {
    features: [
      'Create custom dummy placeholder images with exact dimensions',
      'Custom background color, text color, and custom label',
      'Popular preset dimensions (Banner, Square, Thumbnail, Story)',
      'Instant PNG image download',
    ],
    howToUse: [
      'Input target width and height in pixels.',
      'Pick background and font colors and enter a label.',
      'Download your PNG placeholder image.',
    ],
    faqs: [
      {
        q: 'Can I use these placeholders for client wireframes?',
        a: 'Yes, they are 100% free and open for personal and commercial projects.',
      },
    ],
  },
  'percentage-calculator': {
    features: [
      'Calculate what is X% of Y',
      'Percentage increase and decrease calculation',
      'Calculate original price before and after discount',
      'Ratio comparison and profit margin percentage',
    ],
    howToUse: [
      'Select the percentage formula type you need.',
      'Enter the numbers in the corresponding fields.',
      'View the calculated result and step-by-step breakdown immediately.',
    ],
    faqs: [
      {
        q: 'Can this calculate shopping retail discounts?',
        a: 'Yes, use the Discount calculator mode to find exact savings and final prices.',
      },
    ],
  },
  'aspect-ratio': {
    features: [
      'Calculate dimensions based on standard aspect ratios (16:9, 4:3, 1:1, 21:9)',
      'Calculate custom aspect ratios from any two numbers',
      'Resize images or video dimensions while locking proportions',
      'Visual shape preview with dimension display',
    ],
    howToUse: [
      'Select a common ratio or enter width and height.',
      'Change either dimension to automatically scale the other.',
      'Copy the calculated pixel dimensions.',
    ],
    faqs: [
      {
        q: 'What is standard YouTube and widescreen video ratio?',
        a: '16:9 is the universal widescreen standard (e.g. 1920x1080 or 1280x720).',
      },
    ],
  },
  'timestamp-converter': {
    features: [
      'Convert Unix timestamp (seconds and milliseconds) to human date',
      'Convert human calendar date/time to Unix epoch seconds',
      'Live ticking clock showing current Unix timestamp',
      'Local time, UTC time, and ISO 8601 formatting',
    ],
    howToUse: [
      'Enter a Unix timestamp number or pick a calendar date.',
      'View formatted date strings in local time and UTC.',
      'Click Copy to grab timestamp or formatted date.',
    ],
    faqs: [
      {
        q: 'Does it support 10-digit (seconds) and 13-digit (milliseconds) timestamps?',
        a: 'Yes, the converter auto-detects seconds vs milliseconds.',
      },
    ],
  },
  'unit-converter': {
    features: [
      'Convert units across Length, Weight, Temperature, and Digital Data',
      'Supports Metric and Imperial measurement systems',
      'High-precision mathematical conversion factors',
      'Instant two-way calculation',
    ],
    howToUse: [
      'Choose the measurement category (e.g. Length or Weight).',
      'Select your source unit and destination unit.',
      'Enter a value to see the converted result instantly.',
    ],
    faqs: [
      {
        q: 'Are digital data conversions based on 1024 or 1000?',
        a: 'Uses standard binary factors (1 KB = 1024 Bytes).',
      },
    ],
  },
  'date-diff': {
    features: [
      'Calculate exact duration between two dates',
      'Results broken down in years, months, weeks, days, hours, and minutes',
      'Total day count calculation for project milestones',
      'Optional inclusion of start and end days',
    ],
    howToUse: [
      'Pick the starting date from the calendar.',
      'Pick the ending date.',
      'Read the detailed time elapsed breakdown below.',
    ],
    faqs: [
      {
        q: 'Does it account for leap years?',
        a: 'Yes, full calendar leap years are computed accurately.',
      },
    ],
  },
  'password-generator': {
    features: [
      'Cryptographically secure random password generation',
      'Custom length slider from 6 to 64 characters',
      'Toggles for uppercase, lowercase, numbers, and symbols',
      'Password strength meter and entropy calculation',
    ],
    howToUse: [
      'Choose your desired character length.',
      'Check or uncheck numbers, symbols, and letter sets.',
      'Click Generate and copy your secure password.',
    ],
    faqs: [
      {
        q: 'Are generated passwords ever logged?',
        a: 'Never. Passwords are generated strictly in memory using window.crypto.getRandomValues.',
      },
    ],
  },
  'device-inspector': {
    features: [
      'Inspect screen resolution, viewport size, and pixel ratio',
      'Detect browser user-agent and operating system',
      'Device orientation and touch screen capability check',
      'Network connection type and online status',
    ],
    howToUse: [
      'Open the page on any phone, tablet, or desktop.',
      'Read detailed technical hardware and display metrics.',
      'Click Copy All Specs to share diagnostics with support.',
    ],
    faqs: [
      {
        q: 'Can this help debug responsive design issues?',
        a: 'Yes, it displays exact CSS viewport pixels vs physical device pixels.',
      },
    ],
  },
  'subnet-calculator': {
    features: [
      'Calculate IPv4 subnets from IP and CIDR mask (/0 to /32)',
      'Computes subnet mask, network address, and broadcast address',
      'Usable host IP address range and total host capacity',
      'Displays wildcard mask and binary representation',
    ],
    howToUse: [
      'Enter an IPv4 address (e.g. 192.168.1.1).',
      'Select a CIDR prefix length (e.g. /24).',
      'View comprehensive subnet network parameters below.',
    ],
    faqs: [
      {
        q: 'What is a /24 subnet capacity?',
        a: 'A /24 subnet has 256 total addresses, with 254 usable host addresses.',
      },
    ],
  },
  'meta-tag-generator': {
    features: [
      'Generate HTML title, description, and keyword tags',
      'Open Graph meta tags for Facebook and LinkedIn',
      'Twitter Card meta tags with large image preview',
      'Copy clean HTML tags ready for your website <head>',
    ],
    howToUse: [
      'Fill in your website title, description, URL, and image URL.',
      'Preview your social share cards in real time.',
      'Click Copy Meta Tags to paste into your HTML head.',
    ],
    faqs: [
      {
        q: 'Will these tags help my Google search ranking?',
        a: 'Yes, meta descriptions and Open Graph tags improve search snippet presentation and click-through rates.',
      },
    ],
  },
  'qris-generator': {
    features: [
      'Generate dynamic QRIS with custom transaction amounts and fees',
      'Convert static QRIS to dynamic QRIS with valid CRC-16 checksum',
      'Compliant with Bank Indonesia & ASPI EMVCo standard specifications',
      'Official card preview layout with instant PNG download',
    ],
    howToUse: [
      'Select "Create New QRIS" or "Static to Dynamic QRIS".',
      'Input merchant name, city, and transaction amount.',
      'Click Download QRIS to save your payment QR code.',
    ],
    faqs: [
      {
        q: 'Is this QRIS code valid for BCA, GoPay, OVO, and Dana?',
        a: 'Yes, standard EMVCo Merchant-Presented QRIS is compatible with all Indonesian banks and e-wallets.',
      },
    ],
  },
  'url-shortener': {
    features: [
      'Shorten long links instantly with one click',
      'Automatic downloadable QR code for shortened link',
      'Local link history saved in your browser',
      'Zero advertising redirect pages or delay countdowns',
    ],
    howToUse: [
      'Paste your long URL into the input field.',
      'Click "Shorten URL" to get your compact link.',
      'Copy the shortened link or download the generated QR code.',
    ],
    faqs: [
      {
        q: 'Are shortened links permanent?',
        a: 'Yes, shortened links are hosted on high-availability global shortener infrastructure.',
      },
    ],
  },
  'barcode-generator': {
    features: [
      'Supports Code 128, EAN-13, EAN-8, UPC-A, Code 39, ITF-14, and Pharmacode',
      'Download sharp vector SVG or high-resolution PNG',
      'Full responsive display optimized for both mobile smartphones and desktop screens',
      'Custom bar colors, background colors, height, and display text toggle',
      '100% Client-side — private and secure',
    ],
    howToUse: [
      'Enter the product code, number, or inventory text.',
      'Choose the desired barcode symbology standard.',
      'Adjust height, bar width, and colors as needed.',
      'Click "Download High-Res PNG" or "SVG Vector" to save for printing.',
    ],
    faqs: [
      {
        q: 'Can physical barcode scanners read these barcodes?',
        a: 'Yes, all generated barcodes strictly conform to official ISO/IEC symbology standards and can be scanned by laser, CCD, and smartphone camera scanners.',
      },
    ],
  },
  'invoice-generator': {
    features: [
      'Clean, watermark-free professional invoice layout',
      'Automatic calculations for subtotal, tiered discounts, taxes, and grand totals',
      'Supports multiple currencies: USD ($), EUR (€), IDR (Rp), SGD (S$), GBP (£)',
      'Direct A4 PDF download or browser print mode',
      'Runs completely client-side in your browser for absolute privacy',
    ],
    howToUse: [
      'Enter invoice number, issue date, and due date.',
      'Fill in your business details and the client contact information.',
      'Add items, descriptions, quantity, and unit price.',
      'Set tax rate or discount percentage if applicable.',
      'Click "Download PDF" to generate and save your official invoice.',
    ],
    faqs: [
      {
        q: 'Is there any limit to how many invoices I can create?',
        a: 'No, you can create unlimited invoices completely free with no registration required.',
      },
    ],
  },
  'discount-calculator': {
    features: [
      'Calculate multi-tier compounded discounts (e.g. 50% + 20%)',
      'Flat voucher coupon deduction and tax/VAT calculation',
      'Summary of total savings and effective real discount percentage',
      'Profit margin & selling price markup calculator based on cost (COGS)',
    ],
    howToUse: [
      'Select between "Discounts & Promo" or "Profit Margin & Markup" tabs.',
      'Enter the base retail price or your product cost.',
      'Set discount tiers or target profit margins.',
      'Review the final net payable amount and detailed step-by-step breakdown.',
    ],
    faqs: [
      {
        q: 'What is the difference between Margin and Markup?',
        a: 'Markup is the percentage added on top of your cost price, whereas Margin is the percentage of profit earned from the final selling price.',
      },
    ],
  },
  'pdf-merger': {
    features: [
      'Combine multiple PDF documents into one single file',
      'Easily reorder files up or down before merging',
      'Split & extract specific pages or custom ranges (e.g. 1-3, 5, 8)',
      '100% processed in browser with zero server uploads',
    ],
    howToUse: [
      'Choose whether to "Merge PDFs" or "Split / Extract".',
      'Upload your PDF documents from your device.',
      'Reorder documents or input page numbers to extract.',
      'Click the action button to process and download your new PDF.',
    ],
    faqs: [
      {
        q: 'Is my private document safe?',
        a: 'Yes, your files never leave your device. All processing happens entirely inside your browser memory using WebAssembly.',
      },
    ],
  },
  'webp-converter': {
    features: [
      'Bidirectional conversion: WebP to PNG/JPG and PNG/JPG to WebP',
      'Batch conversion of multiple image files at once',
      'Compression quality slider to reduce file sizes up to 80%',
      'Download individual images or batch download all converted files',
    ],
    howToUse: [
      'Select your desired output format (WebP, PNG, or JPG).',
      'Adjust the image quality slider.',
      'Upload or drag and drop your image files.',
      'Download your converted optimized images.',
    ],
    faqs: [
      {
        q: 'Why should I convert to WebP?',
        a: 'WebP provides superior lossless and lossy compression for web images, saving bandwidth while maintaining crisp visual quality.',
      },
    ],
  },
  'css-gradient': {
    features: [
      'Linear (0-360 degree angle) and Radial gradient modes',
      'Up to 3 color stops with precise color pickers',
      'Glassmorphism frosted glass overlay with blur, opacity, and glow border',
      'Curated modern color presets and random palette generator',
      'One-click CSS code copy for immediate use in stylesheets',
    ],
    howToUse: [
      'Select Linear or Radial gradient and set the direction angle.',
      'Customize color stops or click a preset.',
      'Toggle Glassmorphism if you want a frosted glass card effect.',
      'Click "Copy CSS Code" to paste directly into your project.',
    ],
    faqs: [
      {
        q: 'Is Glassmorphism supported on all browsers?',
        a: 'Yes, the generated CSS includes both backdrop-filter and -webkit-backdrop-filter for universal support across Chrome, Safari, and Firefox.',
      },
    ],
  },
  'json-to-csv': {
    features: [
      'Two-way conversion: JSON to CSV and CSV to JSON',
      'Automatic column discovery for complex nested object arrays',
      'Interactive preview table displaying row counts and structured columns',
      'Direct file export as .csv or .json',
    ],
    howToUse: [
      'Paste your JSON array or CSV text into the editor.',
      'Review the real-time conversion and interactive table preview.',
      'Click "Copy" or "Download File" to save your data.',
    ],
    faqs: [
      {
        q: 'Can I open the generated CSV in Microsoft Excel?',
        a: 'Yes, the CSV output follows standard comma-separated formatting with UTF-8 encoding compatible with Excel, Google Sheets, and LibreOffice.',
      },
    ],
  },
  'cron-builder': {
    features: [
      'Visual editor for 5 standard cron parameters: Minute, Hour, Day, Month, Weekday',
      'Instant human-readable English and Indonesian schedule description',
      'Common cron presets (Every minute, Every 15 min, Midnight, Weekly, Monthly)',
      'One-click copy to crontab, GitHub Actions, or cloud schedulers',
    ],
    howToUse: [
      'Select a quick preset or adjust individual time sliders.',
      'Read the clear natural language schedule explanation.',
      'Click "Copy Syntax" to paste into your server configuration.',
    ],
    faqs: [
      {
        q: 'Which cron standards are supported?',
        a: 'This tool generates universal 5-field cron syntax compatible with Linux crontab, AWS EventBridge, GCP Cloud Scheduler, and Kubernetes CronJobs.',
      },
    ],
  },
};

export function getLocalizedToolFeatures(toolId: string, defaultFeatures: string[], lang: 'id' | 'en'): string[] {
  if (lang === 'en' && TOOL_EN_DETAILS[toolId]?.features) {
    return TOOL_EN_DETAILS[toolId].features;
  }
  return defaultFeatures;
}

export function getLocalizedToolHowToUse(toolId: string, defaultHowToUse: string[], lang: 'id' | 'en'): string[] {
  if (lang === 'en' && TOOL_EN_DETAILS[toolId]?.howToUse) {
    return TOOL_EN_DETAILS[toolId].howToUse;
  }
  return defaultHowToUse;
}

export function getLocalizedToolFaqs(toolId: string, defaultFaqs: ToolFaq[], lang: 'id' | 'en'): ToolFaq[] {
  if (lang === 'en' && TOOL_EN_DETAILS[toolId]?.faqs) {
    return TOOL_EN_DETAILS[toolId].faqs;
  }
  return defaultFaqs;
}
