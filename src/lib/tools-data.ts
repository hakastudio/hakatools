import { CategoryInfo, ToolItem } from './types';

export const CATEGORIES: CategoryInfo[] = [
  {
    "id": "text",
    "name": "Text & Writing",
    "description": "Text manipulation utilities, word counters, line cleaners, and Markdown editors.",
    "icon": "FileText",
    "color": "from-blue-500 to-cyan-500"
  },
  {
    "id": "dev",
    "name": "Developer & Code",
    "description": "JSON formatters, Base64, URL encoders, JWT decoders, UUIDs, and cryptographic hashes.",
    "icon": "Code",
    "color": "from-orange-500 to-purple-500"
  },
  {
    "id": "media",
    "name": "Media & Graphics",
    "description": "QR code generators, image compressors, SVG to PNG converters, and PDF tools.",
    "icon": "Image",
    "color": "from-pink-500 to-rose-500"
  },
  {
    "id": "calc",
    "name": "Calculators & Units",
    "description": "Percentage calculators, aspect ratios, Unix timestamps, and unit converters.",
    "icon": "Calculator",
    "color": "from-amber-500 to-orange-500"
  },
  {
    "id": "security",
    "name": "Security & Utilities",
    "description": "Secure random password generators, device inspectors, IP subnets, and SEO meta tags.",
    "icon": "ShieldCheck",
    "color": "from-orange-500 to-teal-500"
  }
];

export const TOOLS_LIST: ToolItem[] = [
  {
    "id": "word-counter",
    "slug": "word-counter",
    "name": "Word & Character Counter",
    "englishName": "Word & Character Counter",
    "description": "Count words, characters with/without spaces, sentences, paragraphs, and estimate reading time instantly.",
    "englishDescription": "Count words, characters with/without spaces, sentences, paragraphs, and estimate reading time instantly.",
    "longDescription": "Accurate word and character counter that analyzes your text in real time in your browser without sending data to any server.",
    "englishLongDescription": "Accurate word and character counter that analyzes your text in real time in your browser without sending data to any server.",
    "category": "text",
    "icon": "AlignLeft",
    "badge": "Popular",
    "keywords": [
      "word counter",
      "hitung kata",
      "karakter",
      "reading time",
      "penghitung kalimat",
      "paragraf"
    ],
    "features": [
      "Word and character counts (with and without spaces)",
      "Sentence, paragraph, and line counts",
      "Estimated reading time and speaking time",
      "Top keyword density analysis",
      "100% Client-side — text is never uploaded"
    ],
    "howToUse": [
      "Type or paste your text into the editor.",
      "Review real-time statistics updated as you type.",
      "Copy statistics or your text with a single click."
    ],
    "faqs": [
      {
        "q": "Is my text saved on any remote server?",
        "a": "No. All calculations happen entirely within your local browser memory using client-side JavaScript."
      },
      {
        "q": "How is the estimated reading time calculated?",
        "a": "It is calculated using the average human silent reading speed of 200 to 250 words per minute (WPM)."
      },
      {
        "q": "Does this counter differentiate characters with and without spaces?",
        "a": "Yes, distinct metrics are reported for total characters including and excluding whitespace."
      },
      {
        "q": "Is there any character or word length limit?",
        "a": "No limits. You can paste and inspect thousands of paragraphs instantly with zero lag."
      }
    ]
  },
  {
    "id": "case-converter",
    "slug": "case-converter",
    "name": "Case Converter",
    "englishName": "Case Converter",
    "description": "Convert text case between UPPERCASE, lowercase, Title Case, camelCase, snake_case, and kebab-case.",
    "englishDescription": "Convert text case between UPPERCASE, lowercase, Title Case, camelCase, snake_case, and kebab-case.",
    "longDescription": "Universal text case transformer supporting standard grammar styles and developer naming conventions.",
    "englishLongDescription": "Universal text case transformer supporting standard grammar styles and developer naming conventions.",
    "category": "text",
    "icon": "Type",
    "badge": "Popular",
    "keywords": [
      "case converter",
      "uppercase",
      "lowercase",
      "title case",
      "camelcase",
      "kebab-case",
      "snake_case",
      "pascalcase"
    ],
    "features": [
      "Convert to UPPERCASE, lowercase, and Title Case",
      "Developer cases: camelCase, PascalCase, snake_case, kebab-case",
      "Sentence case and Alternating cAsE",
      "One-click clipboard copy"
    ],
    "howToUse": [
      "Paste your text into the input field.",
      "Click the case transformation style you need.",
      "Copy the converted text to your clipboard."
    ],
    "faqs": [
      {
        "q": "What is the difference between camelCase and PascalCase?",
        "a": "camelCase starts with a lowercase letter (e.g., firstName), whereas PascalCase capitalizes every word (e.g., FirstName)."
      },
      {
        "q": "When should I use kebab-case versus snake_case?",
        "a": "kebab-case is standard for web URLs and CSS class names, while snake_case is widely favored in Python and database schema naming."
      },
      {
        "q": "Will converting cases destroy my paragraph line breaks?",
        "a": "No, original line breaks and structural whitespace are safely preserved."
      },
      {
        "q": "Can I transform bulk text with thousands of lines at once?",
        "a": "Absolutely, in-browser processing handles large blocks of text in a few milliseconds."
      }
    ]
  },
  {
    "id": "slug-generator",
    "slug": "slug-generator",
    "name": "URL Slug Generator",
    "englishName": "URL Slug Generator",
    "description": "Generate SEO-friendly URL slugs from text with custom separators and lowercase formatting.",
    "englishDescription": "Generate SEO-friendly URL slugs from text with custom separators and lowercase formatting.",
    "longDescription": "Clean and sanitize strings into search-engine-optimized URL slugs for articles, blogs, and product links.",
    "englishLongDescription": "Clean and sanitize strings into search-engine-optimized URL slugs for articles, blogs, and product links.",
    "category": "text",
    "icon": "Link",
    "keywords": [
      "slug generator",
      "url slug",
      "seo friendly url",
      "permalink",
      "slugifier"
    ],
    "features": [
      "Clean URL slug generation for SEO",
      "Custom separator support (- or _)",
      "Automatic removal of diacritics and special characters",
      "Lowercase conversion and trimming"
    ],
    "howToUse": [
      "Enter an article title, headline, or phrase.",
      "Select your preferred separator character.",
      "Copy the generated slug for your URL structure."
    ],
    "faqs": [
      {
        "q": "Why are clean URL slugs important for search engine optimization?",
        "a": "Readable slugs containing target keywords help search engine crawlers and users understand the page subject instantly."
      },
      {
        "q": "How does this generator handle special symbols and accents?",
        "a": "Accents are normalized, punctuation and special symbols are stripped, and whitespace is replaced by hyphens."
      },
      {
        "q": "Does the slug generator convert uppercase to lowercase?",
        "a": "Yes, all text is automatically lowercased following RFC web standards."
      },
      {
        "q": "Can I use custom separators like underscores instead of hyphens?",
        "a": "Yes, although hyphens (-) are officially recommended by Google Search guidelines."
      }
    ]
  },
  {
    "id": "lorem-ipsum",
    "slug": "lorem-ipsum",
    "name": "Lorem Ipsum Generator",
    "englishName": "Lorem Ipsum Generator",
    "description": "Generate dummy placeholder text in paragraphs, sentences, or words with custom length.",
    "englishDescription": "Generate dummy placeholder text in paragraphs, sentences, or words with custom length.",
    "longDescription": "Fast and customizable Lorem Ipsum dummy text generator for UI designers, developers, and copywriters.",
    "englishLongDescription": "Fast and customizable Lorem Ipsum dummy text generator for UI designers, developers, and copywriters.",
    "category": "text",
    "icon": "BookOpen",
    "keywords": [
      "lorem ipsum",
      "dummy text",
      "placeholder text",
      "teks contoh",
      "filler text"
    ],
    "features": [
      "Generate paragraphs, sentences, or words",
      "Custom length slider up to 50 items",
      "Optional HTML tag formatting (<p>, <li>)",
      "Classic Latin placeholder vocabulary"
    ],
    "howToUse": [
      "Choose whether to generate paragraphs, sentences, or words.",
      "Adjust the count slider to the desired volume.",
      "Click Generate and copy your placeholder text."
    ],
    "faqs": [
      {
        "q": "Where does Lorem Ipsum text originate from?",
        "a": "It comes from classical Latin literature written by Cicero in 45 BC (\"De Finibus Bonorum et Malorum\")."
      },
      {
        "q": "Why do designers and developers rely on placeholder text?",
        "a": "It prevents viewers from getting distracted by real copy, keeping focus on layout hierarchy and typography."
      },
      {
        "q": "Can I copy the generated text wrapped in HTML <p> tags?",
        "a": "Yes, you can toggle between plain text and formatted HTML markup for direct paste into code."
      },
      {
        "q": "How many paragraphs can I generate at once?",
        "a": "You can generate up to dozens of paragraphs or thousands of words tailored to your mockup requirements."
      }
    ]
  },
  {
    "id": "text-diff",
    "slug": "text-diff",
    "name": "Text Diff Checker",
    "englishName": "Text Diff Checker",
    "description": "Compare two text versions side-by-side with line-by-line and character-level difference highlighting.",
    "englishDescription": "Compare two text versions side-by-side with line-by-line and character-level difference highlighting.",
    "longDescription": "Real-time text difference comparison tool to quickly inspect edits, revisions, and code changes.",
    "englishLongDescription": "Real-time text difference comparison tool to quickly inspect edits, revisions, and code changes.",
    "category": "text",
    "icon": "GitCompare",
    "badge": "Pro",
    "keywords": [
      "text diff",
      "diff checker",
      "bandingkan teks",
      "compare text",
      "perbedaan teks"
    ],
    "features": [
      "Visual side-by-side diff comparison",
      "Additions highlighted in green, deletions in red",
      "Line-by-line and character-level inspection",
      "Fast inline difference calculation"
    ],
    "howToUse": [
      "Paste the original text in the left panel.",
      "Paste the modified version in the right panel.",
      "Inspect highlighted additions and removals below."
    ],
    "faqs": [
      {
        "q": "What are the key benefits of this visual text diff checker?",
        "a": "It highlights additions (in green) and deletions (in red) side by side for instant revision tracking."
      },
      {
        "q": "Does it compare line-by-line or word-by-word?",
        "a": "It supports granular comparison down to word and character levels for pinpoint accuracy."
      },
      {
        "q": "Is my confidential text or code kept private?",
        "a": "100% safe. The diff algorithm runs strictly inside your local browser memory with zero network uploads."
      },
      {
        "q": "Can I use this to inspect source code revisions?",
        "a": "Yes, it is ideal for comparing changes in HTML, CSS, JavaScript, JSON configurations, or article drafts."
      }
    ]
  },
  {
    "id": "markdown-previewer",
    "slug": "markdown-previewer",
    "name": "Markdown Live Previewer",
    "englishName": "Markdown Live Previewer",
    "description": "Write and preview GitHub-flavored Markdown in real time with HTML export and copy shortcuts.",
    "englishDescription": "Write and preview GitHub-flavored Markdown in real time with HTML export and copy shortcuts.",
    "longDescription": "Live dual-pane Markdown editor with instant HTML rendering, syntax highlighting, and table support.",
    "englishLongDescription": "Live dual-pane Markdown editor with instant HTML rendering, syntax highlighting, and table support.",
    "category": "text",
    "icon": "Code2",
    "keywords": [
      "markdown",
      "markdown editor",
      "markdown to html",
      "live preview",
      "readme editor"
    ],
    "features": [
      "Dual-pane live Markdown preview",
      "GitHub Flavored Markdown (GFM) support",
      "Code syntax blocks, tables, and blockquotes",
      "Export rendered HTML or copy raw text"
    ],
    "howToUse": [
      "Type or paste Markdown into the left editor.",
      "See formatted output rendered in the right pane in real time.",
      "Click Copy HTML to use in your website or CMS."
    ],
    "faqs": [
      {
        "q": "Does this editor support GitHub Flavored Markdown (GFM)?",
        "a": "Yes, tables, task checklists, strikethrough, and fenced code blocks with language tags are fully supported."
      },
      {
        "q": "Can I export or copy the compiled HTML output?",
        "a": "Yes, you can copy the raw Markdown source or the rendered HTML markup with one click."
      },
      {
        "q": "Does the preview update in real-time as I type?",
        "a": "Yes, rendering happens instantaneously with zero debounce lag or manual refresh needed."
      },
      {
        "q": "Is my Markdown content saved if I close the browser tab?",
        "a": "Content is held in volatile browser memory. We recommend copying or saving your notes before closing."
      }
    ]
  },
  {
    "id": "line-sorter",
    "slug": "line-sorter",
    "name": "Line Sorter & Deduplicator",
    "englishName": "Line Sorter & Deduplicator",
    "description": "Sort text lines alphabetically (A-Z / Z-A), remove duplicate lines, trim whitespace, and reorder.",
    "englishDescription": "Sort text lines alphabetically (A-Z / Z-A), remove duplicate lines, trim whitespace, and reorder.",
    "longDescription": "Comprehensive line organizer to clean up lists, remove duplicates, sort lines, and strip empty spaces.",
    "englishLongDescription": "Comprehensive line organizer to clean up lists, remove duplicates, sort lines, and strip empty spaces.",
    "category": "text",
    "icon": "ListFilter",
    "keywords": [
      "sort lines",
      "remove duplicates",
      "hapus duplikat",
      "urutkan baris",
      "alphabetical sort"
    ],
    "features": [
      "Remove duplicate lines (Case-sensitive or case-insensitive)",
      "Sort alphabetically (A-Z) and Reverse (Z-A)",
      "Sort by character length (Short to Long / Long to Short)",
      "Remove blank lines & trim whitespace from edges",
      "Instant real-time line count tracking"
    ],
    "howToUse": [
      "Paste your list of lines or items into the text area.",
      "Click the desired action button (Remove Duplicates, Sort A-Z, etc.).",
      "Copy the cleaned, sorted list with one click."
    ],
    "faqs": [
      {
        "q": "How many lines can this tool sort and clean at once?",
        "a": "Tens of thousands of lines can be sorted in milliseconds using high-performance local array processing."
      },
      {
        "q": "How does duplicate line removal work?",
        "a": "Click \"Remove Duplicates\" to filter unique lines, with options for case-sensitive or case-insensitive matching."
      },
      {
        "q": "Can I sort lines by character length?",
        "a": "Yes, you can sort alphabetically (A-Z / Z-A) or by string length from shortest to longest."
      },
      {
        "q": "Can blank or whitespace-only lines be removed automatically?",
        "a": "Yes, one click eliminates all empty rows and trims excessive trailing whitespace."
      }
    ]
  },
  {
    "id": "find-replace",
    "slug": "find-replace",
    "name": "Text Find & Replace",
    "englishName": "Text Find & Replace",
    "description": "Find and replace text using standard matching or regular expressions (RegEx) with live preview.",
    "englishDescription": "Find and replace text using standard matching or regular expressions (RegEx) with live preview.",
    "longDescription": "Powerful text substitution utility supporting case sensitivity, whole words, and regular expression replacement.",
    "englishLongDescription": "Powerful text substitution utility supporting case sensitivity, whole words, and regular expression replacement.",
    "category": "text",
    "icon": "Search",
    "keywords": [
      "find and replace",
      "cari dan ganti",
      "regex replace",
      "replace text"
    ],
    "features": [
      "Instant search and replace with live match count",
      "Case-sensitive and whole-word matching options",
      "Regular expression (RegEx) search support",
      "Preserves original formatting and line breaks"
    ],
    "howToUse": [
      "Paste your content into the main text box.",
      "Enter the search query and the replacement text.",
      "Click Replace All to apply changes instantly."
    ],
    "faqs": [
      {
        "q": "Does this Find & Replace tool support Regular Expressions (RegEx)?",
        "a": "Yes, toggle the RegEx switch to match advanced patterns like emails, phone numbers, or code tags."
      },
      {
        "q": "Is matching case-sensitive?",
        "a": "You can toggle case sensitivity on or off depending on your editing precision needs."
      },
      {
        "q": "Can I preview the number of matches found before replacing?",
        "a": "Yes, real-time match counters display exactly how many occurrences exist in your document."
      },
      {
        "q": "Is my text data uploaded to a server during batch replacement?",
        "a": "Not at all. Replacements execute purely in your local browser memory."
      }
    ]
  },
  {
    "id": "json-formatter",
    "slug": "json-formatter",
    "name": "JSON Formatter & Validator",
    "englishName": "JSON Formatter & Validator",
    "description": "Format, validate, beautify, and minify JSON data with instant syntax error detection.",
    "englishDescription": "Format, validate, beautify, and minify JSON data with instant syntax error detection.",
    "longDescription": "Zero-latency JSON formatter and validator running entirely client-side to keep your sensitive payloads private.",
    "englishLongDescription": "Zero-latency JSON formatter and validator running entirely client-side to keep your sensitive payloads private.",
    "category": "dev",
    "icon": "Braces",
    "badge": "Popular",
    "keywords": [
      "json formatter",
      "json validator",
      "beautify json",
      "minify json",
      "format json"
    ],
    "features": [
      "Beautify unformatted or minified JSON with 2 or 4 spaces",
      "Minify JSON to compact single-line string",
      "Strict syntax validation with line/column error pointer",
      "100% private — JSON payloads never leave your browser"
    ],
    "howToUse": [
      "Paste your JSON data into the editor.",
      "Click Beautify or Minify to reformat.",
      "Copy the clean JSON or download as a .json file."
    ],
    "faqs": [
      {
        "q": "What happens if my JSON payload contains syntax errors?",
        "a": "The real-time validator highlights the exact line and character position of the syntax violation."
      },
      {
        "q": "Can I minify JSON into a single compact string?",
        "a": "Yes, click Minify to strip unnecessary whitespace and shrink payloads for network efficiency."
      },
      {
        "q": "Can I toggle indentation width between 2 and 4 spaces?",
        "a": "Yes, choose 2 spaces or 4 spaces to match your engineering team's style guide."
      },
      {
        "q": "Is it safe to format JSON containing API tokens or sensitive customer records?",
        "a": "100% secure. Parsing runs locally via native browser engines with zero cloud telemetry."
      }
    ]
  },
  {
    "id": "base64-tool",
    "slug": "base64-tool",
    "name": "Base64 Encoder & Decoder",
    "englishName": "Base64 Encoder & Decoder",
    "description": "Encode and decode plain text or binary files to and from Base64 string format instantly.",
    "englishDescription": "Encode and decode plain text or binary files to and from Base64 string format instantly.",
    "longDescription": "Secure client-side Base64 encoder and decoder with live character counting and instant clipboard copy.",
    "englishLongDescription": "Secure client-side Base64 encoder and decoder with live character counting and instant clipboard copy.",
    "category": "dev",
    "icon": "Binary",
    "keywords": [
      "base64",
      "base64 encode",
      "base64 decode",
      "image to base64",
      "konversi base64"
    ],
    "features": [
      "Encode plain text to Base64 string format",
      "Decode Base64 strings back to UTF-8 plain text",
      "Real-time character and byte counting",
      "Instant clipboard copy and error detection"
    ],
    "howToUse": [
      "Enter text or Base64 into the input area.",
      "Click Encode or Decode.",
      "Copy the resulting output instantly."
    ],
    "faqs": [
      {
        "q": "What is Base64 encoding and when is it required?",
        "a": "Base64 converts binary or textual data into safe ASCII characters for reliable HTTP header and email transmissions."
      },
      {
        "q": "Is Base64 a form of cryptographic encryption?",
        "a": "No. Base64 is an open encoding scheme for data transport compatibility, not a secret cipher or password protection."
      },
      {
        "q": "Does this tool support UTF-8 characters like emojis and non-Latin alphabets?",
        "a": "Yes, modern UTF-8 buffer handling ensures special symbols, accents, and emojis encode accurately."
      },
      {
        "q": "Can I encode small images or files into Base64 Data URIs?",
        "a": "Yes, upload small files to generate valid Data URI strings ready for embedding in HTML or CSS."
      }
    ]
  },
  {
    "id": "url-encoder",
    "slug": "url-encoder",
    "name": "URL Encoder & Decoder",
    "englishName": "URL Encoder & Decoder",
    "description": "Encode and decode URL strings and query parameters using standard RFC 3986 percent-encoding.",
    "englishDescription": "Encode and decode URL strings and query parameters using standard RFC 3986 percent-encoding.",
    "longDescription": "Web developer utility to encode special URL characters or decode percent-encoded query strings cleanly.",
    "englishLongDescription": "Web developer utility to encode special URL characters or decode percent-encoded query strings cleanly.",
    "category": "dev",
    "icon": "Globe",
    "keywords": [
      "url encode",
      "url decode",
      "uri component",
      "percent encoding",
      "escape url"
    ],
    "features": [
      "Encode special characters using RFC 3986 percent-encoding",
      "Decode percent-encoded URL query parameters back to plain text",
      "One-click swap between encode and decode mode",
      "Supports full URLs or isolated query string values"
    ],
    "howToUse": [
      "Paste your URL or parameter string.",
      "Select Encode or Decode.",
      "Copy the sanitized URL string."
    ],
    "faqs": [
      {
        "q": "When is URL Percent-Encoding required?",
        "a": "Whenever query parameters contain spaces, ampersands (&), hashes (#), or non-ASCII characters that break browser address parsing."
      },
      {
        "q": "What is the difference between encodeURI and encodeURIComponent?",
        "a": "encodeURI preserves structural symbols like slashes and colons, while encodeURIComponent escapes all punctuation delimiters."
      },
      {
        "q": "Is it safe to decode lengthy URLs with deep query strings?",
        "a": "Yes, decoding handles deeply nested query strings instantly without any truncation."
      },
      {
        "q": "Why do spaces encode as %20 or +?",
        "a": "%20 is the canonical RFC 3986 standard for URL paths, while + is historical form data encoding convention."
      }
    ]
  },
  {
    "id": "jwt-decoder",
    "slug": "jwt-decoder",
    "name": "JWT Token Decoder",
    "englishName": "JWT Token Decoder",
    "description": "Decode JSON Web Tokens (JWT) to inspect header, payload claims, and expiration date safely.",
    "englishDescription": "Decode JSON Web Tokens (JWT) to inspect header, payload claims, and expiration date safely.",
    "longDescription": "Inspect token claims and validity client-side without sending private JWT secrets or credentials to any remote server.",
    "englishLongDescription": "Inspect token claims and validity client-side without sending private JWT secrets or credentials to any remote server.",
    "category": "dev",
    "icon": "Key",
    "badge": "Pro",
    "keywords": [
      "jwt decoder",
      "json web token",
      "decode jwt",
      "jwt inspector",
      "token parser"
    ],
    "features": [
      "Decode JWT Header and Payload JSON structures",
      "Human-readable expiration (exp) and issued-at (iat) dates",
      "Visual token expiration countdown status badge",
      "100% Client-Side — private claims never touch any server"
    ],
    "howToUse": [
      "Paste your JWT Bearer token into the input box.",
      "Inspect decoded Header and Payload claims below.",
      "Check token expiration status and validity."
    ],
    "faqs": [
      {
        "q": "Does this JWT decoder transmit my access token to any cloud server?",
        "a": "No. Decoding executes 100% client-side by unpacking the Base64Url string in your browser."
      },
      {
        "q": "Can I inspect the token expiration timestamp in readable human time?",
        "a": "Yes, Unix epoch timestamps in exp and iat claims are converted to your local timezone automatically."
      },
      {
        "q": "Can this tool verify cryptographic token signatures?",
        "a": "This is an inspection decoder. Cryptographic verification requires your private server signing secret."
      },
      {
        "q": "What are the three distinct sections of a JSON Web Token?",
        "a": "A JWT consists of a Header (algorithm), a Payload (user claims), and a Signature, separated by dots."
      }
    ]
  },
  {
    "id": "uuid-generator",
    "slug": "uuid-generator",
    "name": "UUID / GUID Generator",
    "englishName": "UUID / GUID Generator",
    "description": "Generate cryptographically secure UUID v4 identifiers in bulk with uppercase and hyphen options.",
    "englishDescription": "Generate cryptographically secure UUID v4 identifiers in bulk with uppercase and hyphen options.",
    "longDescription": "Batch UUID v4 generator powered by Web Crypto API for distributed systems, databases, and APIs.",
    "englishLongDescription": "Batch UUID v4 generator powered by Web Crypto API for distributed systems, databases, and APIs.",
    "category": "dev",
    "icon": "Fingerprint",
    "keywords": [
      "uuid generator",
      "guid generator",
      "uuid v4",
      "unique id",
      "random id"
    ],
    "features": [
      "Generate cryptographically random UUID v4 identifiers",
      "Bulk batch generation up to 100 UUIDs at once",
      "Uppercase or lowercase output toggle",
      "Optional hyphen removal formatting"
    ],
    "howToUse": [
      "Specify the number of UUIDs you want to create.",
      "Choose uppercase or hyphen formatting preferences.",
      "Click Generate and copy all generated IDs."
    ],
    "faqs": [
      {
        "q": "What is a Version 4 (v4) UUID?",
        "a": "A UUID v4 is a 128-bit universally unique identifier generated using cryptographically secure pseudorandom numbers."
      },
      {
        "q": "How likely is a UUID v4 collision in production systems?",
        "a": "The mathematical probability of collision is practically zero, making it universally reliable for distributed database keys."
      },
      {
        "q": "Can I generate batch UUIDs simultaneously?",
        "a": "Yes, generate up to 100 unique UUIDs at once with or without standard hyphens and uppercase toggles."
      },
      {
        "q": "Does this generator use a cryptographically strong entropy source?",
        "a": "Yes, it leverages the browser's native crypto.getRandomValues() API for maximum cryptographic randomness."
      }
    ]
  },
  {
    "id": "hash-generator",
    "slug": "hash-generator",
    "name": "Crypto Hash Generator",
    "englishName": "Crypto Hash Generator",
    "description": "Calculate cryptographic checksums including MD5, SHA-1, SHA-256, and SHA-512 in real time.",
    "englishDescription": "Calculate cryptographic checksums including MD5, SHA-1, SHA-256, and SHA-512 in real time.",
    "longDescription": "Multi-algorithm hashing utility to compute and verify message digests client-side without server upload.",
    "englishLongDescription": "Multi-algorithm hashing utility to compute and verify message digests client-side without server upload.",
    "category": "dev",
    "icon": "Hash",
    "keywords": [
      "hash generator",
      "sha256",
      "md5",
      "sha1",
      "sha512",
      "checksum",
      "crypto hash"
    ],
    "features": [
      "Calculate MD5, SHA-1, SHA-256, and SHA-512 hashes simultaneously",
      "Real-time hash recalculation as you type",
      "Individual copy buttons for each algorithm output",
      "Client-side cryptographic execution"
    ],
    "howToUse": [
      "Type or paste your input text into the field.",
      "View generated hash digests across all algorithms below.",
      "Click Copy next to your desired hash format."
    ],
    "faqs": [
      {
        "q": "Which cryptographic hash algorithms are supported?",
        "a": "It supports MD5, SHA-1, SHA-256, and SHA-512 hashes in real-time."
      },
      {
        "q": "Can a generated hash string be decrypted back into plain text?",
        "a": "No. Cryptographic hash functions are strictly one-way mathematical operations that cannot be inverted."
      },
      {
        "q": "Why is SHA-256 preferred over MD5 for security verifications?",
        "a": "MD5 is cryptographically broken due to collision vulnerabilities, while SHA-256 provides modern collision resistance."
      },
      {
        "q": "Is plain text uploaded to any server during hashing?",
        "a": "No. All hash computations run on your CPU using browser-native Web Cryptography implementations."
      }
    ]
  },
  {
    "id": "css-box-shadow",
    "slug": "css-box-shadow",
    "name": "CSS Box Shadow Generator",
    "englishName": "CSS Box Shadow Generator",
    "description": "Visually configure multi-layered CSS box-shadows with blur, spread, color, and copy clean CSS code.",
    "englishDescription": "Visually configure multi-layered CSS box-shadows with blur, spread, color, and copy clean CSS code.",
    "longDescription": "Interactive CSS box-shadow builder with real-time preview, inset shadows, opacity, and one-click code copying.",
    "englishLongDescription": "Interactive CSS box-shadow builder with real-time preview, inset shadows, opacity, and one-click code copying.",
    "category": "dev",
    "icon": "Layers",
    "keywords": [
      "box shadow",
      "css shadow generator",
      "css box shadow",
      "drop shadow",
      "bayangan css"
    ],
    "features": [
      "Visual interactive shadow control sliders",
      "Adjust horizontal/vertical offset, blur, and spread",
      "Inset shadow toggle and color alpha opacity picker",
      "Copy ready-to-use cross-browser CSS code"
    ],
    "howToUse": [
      "Adjust sliders to customize your shadow effect.",
      "Preview the live result on the sample box.",
      "Click Copy CSS to paste into your stylesheet."
    ],
    "faqs": [
      {
        "q": "What properties can be adjusted on this shadow generator?",
        "a": "Horizontal offset (X), vertical offset (Y), blur radius, spread radius, shadow color/opacity, and inset mode."
      },
      {
        "q": "Can I stack multiple shadow layers for a realistic effect?",
        "a": "Yes, stacking subtle layered shadows produces modern, high-end soft elevation aesthetics."
      },
      {
        "q": "Is the generated CSS code universally compatible with all browsers?",
        "a": "Yes, standard CSS box-shadow syntax works natively across all modern desktop and mobile browsers."
      },
      {
        "q": "How do I apply the generated code into my styling sheet?",
        "a": "Click \"Copy CSS\" and paste the rule directly into your stylesheet, inline styles, or Tailwind config."
      }
    ]
  },
  {
    "id": "html-entity",
    "slug": "html-entity",
    "name": "HTML Entity Encoder & Decoder",
    "englishName": "HTML Entity Encoder & Decoder",
    "description": "Encode special characters into HTML entities (&amp;, &lt;, &gt;) and decode entities back to plain text.",
    "englishDescription": "Encode special characters into HTML entities (&amp;, &lt;, &gt;) and decode entities back to plain text.",
    "longDescription": "Prevent XSS vulnerabilities and display symbols properly by converting characters to standard HTML entities.",
    "englishLongDescription": "Prevent XSS vulnerabilities and display symbols properly by converting characters to standard HTML entities.",
    "category": "dev",
    "icon": "CodeSquare",
    "keywords": [
      "html entity",
      "encode html",
      "decode html",
      "escape html",
      "html special chars"
    ],
    "features": [
      "Encode special characters into HTML entities (&amp;, &lt;, &gt;)",
      "Decode HTML entities back to readable plain text",
      "Named entity and numeric entity format support",
      "Prevents XSS vulnerabilities in web output"
    ],
    "howToUse": [
      "Enter raw code or text containing HTML entities.",
      "Click Encode or Decode.",
      "Copy the converted string."
    ],
    "faqs": [
      {
        "q": "What is an HTML entity and why is it essential for web pages?",
        "a": "HTML entities represent reserved characters like < (&lt;) and > (&gt;) so browsers don't parse them as code tags."
      },
      {
        "q": "Does escaping HTML entities protect against Cross-Site Scripting (XSS)?",
        "a": "Yes, escaping <, >, \", ', & is a fundamental defense against reflective and stored XSS vulnerabilities."
      },
      {
        "q": "Can I decode existing entities back into readable plain characters?",
        "a": "Yes, switch seamlessly between Encode mode and Decode mode with a single click."
      },
      {
        "q": "Are named entities (&copy;) and numeric entities (&#169;) supported?",
        "a": "Yes, both named and numeric standard HTML5 entities are recognized accurately."
      }
    ]
  },
  {
    "id": "color-converter",
    "slug": "color-converter",
    "name": "Color Palette & Converter",
    "englishName": "Color Palette & Converter",
    "description": "Convert color codes between HEX, RGB, HSL, and HSV with color picker and contrast checker.",
    "englishDescription": "Convert color codes between HEX, RGB, HSL, and HSV with color picker and contrast checker.",
    "longDescription": "Interactive color palette picker and color code converter for UI/UX designers and frontend engineers.",
    "englishLongDescription": "Interactive color palette picker and color code converter for UI/UX designers and frontend engineers.",
    "category": "dev",
    "icon": "Palette",
    "badge": "Popular",
    "keywords": [
      "color converter",
      "hex to rgb",
      "rgb to hex",
      "hsl converter",
      "color picker",
      "wcag contrast"
    ],
    "features": [
      "Real-time bidirectional HEX, RGB, HSL, and HSV conversion",
      "Interactive visual color picker and palette presets",
      "WCAG contrast ratio checker for light and dark text",
      "One-click format copying to clipboard"
    ],
    "howToUse": [
      "Select a color using the picker or type any code format.",
      "Inspect synchronized values across HEX, RGB, and HSL.",
      "Click Copy next to your preferred color representation."
    ],
    "faqs": [
      {
        "q": "Which color models are supported for cross-conversion?",
        "a": "It supports real-time two-way conversion between HEX, RGB, and HSL color models."
      },
      {
        "q": "Does this converter handle opacity and alpha transparency channels?",
        "a": "Yes, adjust alpha sliders to produce accurate RGBA, HSLA, or 8-digit HEX color codes."
      },
      {
        "q": "Can I choose colors using an interactive visual picker?",
        "a": "Yes, utilize the integrated system color picker or input direct numeric codes into any field."
      },
      {
        "q": "Does it display text contrast recommendations?",
        "a": "The preview box automatically renders black and white text over your selected color to verify readability."
      }
    ]
  },
  {
    "id": "qr-code-generator",
    "slug": "qr-code-generator",
    "name": "QR Code Generator",
    "englishName": "QR Code Generator",
    "description": "Create custom QR codes for URLs, text, WiFi, email, and phone numbers with PNG download.",
    "englishDescription": "Create custom QR codes for URLs, text, WiFi, email, and phone numbers with PNG download.",
    "longDescription": "Fast, high-resolution QR Code generator with customizable error correction levels and margin options.",
    "englishLongDescription": "Fast, high-resolution QR Code generator with customizable error correction levels and margin options.",
    "category": "media",
    "icon": "QrCode",
    "badge": "Popular",
    "keywords": [
      "qr code",
      "bikin qr code",
      "generator qr",
      "qr code wifi",
      "qr whatsapp",
      "unduh qr code"
    ],
    "features": [
      "Generate QR codes for URLs, plain text, WiFi, and contact data",
      "Customizable error correction levels (L, M, Q, H)",
      "High-resolution PNG image download",
      "Instant dynamic rendering without third-party APIs"
    ],
    "howToUse": [
      "Type your URL or message into the content box.",
      "The QR code updates automatically on the screen.",
      "Click Download PNG to save your QR image."
    ],
    "faqs": [
      {
        "q": "Do static QR codes generated by this tool ever expire?",
        "a": "No. Static QR codes encode destination data directly into the matrix pattern and work permanently without expiration."
      },
      {
        "q": "Which download formats are available for the QR code?",
        "a": "You can export crisp high-resolution PNG images for screens or scalable vector SVG files for billboard printing."
      },
      {
        "q": "What does Error Correction Level accomplish?",
        "a": "It embeds redundant parity data allowing QR codes to be read even if up to 30% of the surface is damaged or obscured."
      },
      {
        "q": "Can I create QR codes for Wi-Fi access or plain text?",
        "a": "Yes, it supports web links, phone numbers, WhatsApp links, email templates, and Wi-Fi credentials."
      }
    ]
  },
  {
    "id": "image-to-pdf",
    "slug": "image-to-pdf",
    "name": "Image / JPG to PDF Converter",
    "englishName": "Image / JPG to PDF Converter",
    "description": "Convert JPG, PNG, and WebP images into a high-quality PDF document with custom page orientation.",
    "englishDescription": "Convert JPG, PNG, and WebP images into a high-quality PDF document with custom page orientation.",
    "longDescription": "Batch image-to-PDF converter running 100% in your browser. Reorder pages, select A4/Letter size, and download.",
    "englishLongDescription": "Batch image-to-PDF converter running 100% in your browser. Reorder pages, select A4/Letter size, and download.",
    "category": "media",
    "icon": "Image",
    "badge": "Popular",
    "keywords": [
      "jpg to pdf",
      "image to pdf",
      "ubah foto ke pdf",
      "convert jpg to pdf",
      "foto ke dokumen pdf",
      "png to pdf"
    ],
    "features": [
      "Batch convert multiple JPG, PNG, and WebP images to a single PDF",
      "Reorder pages with easy drag-and-drop or move buttons",
      "Standard page formats: A4, US Letter, or Image Auto-Fit",
      "Orientation modes: Portrait, Landscape, or Auto",
      "100% Client-side: Your private photos are never uploaded to any server"
    ],
    "howToUse": [
      "Drag and drop or select one or multiple photos.",
      "Arrange page order and select your preferred paper format.",
      "Click \"Convert & Download PDF\" to get your file."
    ],
    "faqs": [
      {
        "q": "Which image file formats are accepted for PDF conversion?",
        "a": "JPG, JPEG, PNG, and WebP raster images are all supported natively."
      },
      {
        "q": "Is there a cap on the number of photos I can combine?",
        "a": "You can merge dozens of images into a single structured PDF bounded only by your browser's RAM."
      },
      {
        "q": "Are sensitive documents like passports or IDs safe from leaks?",
        "a": "Absolutely. Processing runs 100% client-side with zero cloud transmission or storage."
      },
      {
        "q": "Can I choose page orientation between Portrait and Landscape?",
        "a": "Yes, toggle Portrait, Landscape, or automatic orientation matching each photo's aspect ratio."
      }
    ]
  },
  {
    "id": "word-to-pdf",
    "slug": "word-to-pdf",
    "name": "Word to PDF Converter",
    "englishName": "Word to PDF Converter",
    "description": "Convert Word documents (.docx) or rich text directly into printable A4 PDF files.",
    "englishDescription": "Convert Word documents (.docx) or rich text directly into printable A4 PDF files.",
    "longDescription": "Browser-based DOCX-to-PDF converter. Extracts formatted text and generates standardized PDF documents.",
    "englishLongDescription": "Browser-based DOCX-to-PDF converter. Extracts formatted text and generates standardized PDF documents.",
    "category": "text",
    "icon": "FileText",
    "badge": "New",
    "keywords": [
      "word to pdf",
      "docx to pdf",
      "convert word to pdf",
      "ubah word ke pdf",
      "dokumen ke pdf"
    ],
    "features": [
      "Convert Word .docx files or rich text directly into standard A4 PDF",
      "Preserves paragraphs, headings, bullet lists, and bold/italic styles",
      "Adjust font style, line spacing, and margin padding",
      "100% local: Confidential documents never leave your computer"
    ],
    "howToUse": [
      "Upload a .docx file or paste formatted document text.",
      "Preview extracted text and customize font or spacing if desired.",
      "Click \"Generate & Download PDF\" to download."
    ],
    "faqs": [
      {
        "q": "Which Word file extensions are supported for conversion?",
        "a": "Modern Microsoft Word files with .docx format are supported."
      },
      {
        "q": "Do I need Microsoft Office or Word installed on my system?",
        "a": "No. Processing runs entirely via local web parser libraries without third-party software dependencies."
      },
      {
        "q": "Why do complex custom fonts or table margins occasionally shift?",
        "a": "Documents are converted via standard web rendering. Clean standard typography yields optimal layout fidelity."
      },
      {
        "q": "Is my private Word document uploaded to external cloud servers?",
        "a": "No. All parsing and PDF rendering happen strictly inside your browser environment."
      }
    ]
  },
  {
    "id": "image-compressor",
    "slug": "image-compressor",
    "name": "Image Compressor & Resizer",
    "englishName": "Image Compressor & Resizer",
    "description": "Compress and resize JPG, PNG, and WebP images to reduce file size while maintaining visual quality.",
    "englishDescription": "Compress and resize JPG, PNG, and WebP images to reduce file size while maintaining visual quality.",
    "longDescription": "Client-side image optimizer with quality slider, resolution resizing, and side-by-side file size comparison.",
    "englishLongDescription": "Client-side image optimizer with quality slider, resolution resizing, and side-by-side file size comparison.",
    "category": "media",
    "icon": "Minimize2",
    "badge": "Popular",
    "keywords": [
      "image compressor",
      "kompres foto",
      "kecilkan ukuran gambar",
      "resize image",
      "compress png",
      "compress jpg"
    ],
    "features": [
      "Compress JPG, PNG, and WebP images to reduce file size",
      "Interactive quality slider with side-by-side visual preview",
      "Custom width and height resizing dimensions",
      "Shows exact KB saved and compression percentage"
    ],
    "howToUse": [
      "Upload an image from your device.",
      "Adjust the quality slider and dimension settings.",
      "Click Download to save the optimized image."
    ],
    "faqs": [
      {
        "q": "How does this compressor reduce file size without losing quality?",
        "a": "It utilizes browser-native Canvas compression matrices, removing redundant color data while retaining visual sharpness."
      },
      {
        "q": "What percentage of size reduction can I expect?",
        "a": "Typically between 50% and 85% compression efficiency depending on selected quality levels."
      },
      {
        "q": "Are the original pixel dimensions (width & height) preserved?",
        "a": "Yes, original pixel dimensions remain identical unless you explicitly choose to resize them."
      },
      {
        "q": "Will my original file be overwritten upon download?",
        "a": "No, compressed images download as distinct new files, leaving your source assets untouched."
      }
    ]
  },
  {
    "id": "svg-to-png",
    "slug": "svg-to-png",
    "name": "SVG to PNG Converter",
    "englishName": "SVG to PNG Converter",
    "description": "Convert SVG vector files or SVG markup code into high-resolution PNG raster images.",
    "englishDescription": "Convert SVG vector files or SVG markup code into high-resolution PNG raster images.",
    "longDescription": "Client-side SVG-to-PNG rasterizer with custom scale factors (1x, 2x, 4x) and transparent background support.",
    "englishLongDescription": "Client-side SVG-to-PNG rasterizer with custom scale factors (1x, 2x, 4x) and transparent background support.",
    "category": "media",
    "icon": "FileType",
    "keywords": [
      "svg to png",
      "konversi svg",
      "convert svg to png",
      "vector to raster"
    ],
    "features": [
      "Convert SVG vector files or raw SVG code to PNG raster images",
      "Scale multipliers: 1x, 2x, 3x, and 4x for retina displays",
      "Transparent or custom solid background color option",
      "Preserves crisp vector edges at high resolutions"
    ],
    "howToUse": [
      "Upload an .svg file or paste raw SVG markup code.",
      "Select your target resolution multiplier and background style.",
      "Click Download PNG to save."
    ],
    "faqs": [
      {
        "q": "Why should I convert vector SVG files into raster PNGs?",
        "a": "PNGs provide universal compatibility for PowerPoint decks, Word docs, email signatures, and platforms without SVG support."
      },
      {
        "q": "Can I render high-DPI output to avoid pixelation on large prints?",
        "a": "Yes, choose scale multipliers (1x, 2x, 4x) to export ultra-sharp high-resolution raster images."
      },
      {
        "q": "Is transparent background transparency preserved in the output PNG?",
        "a": "Yes, full alpha channel transparency from the vector source is strictly preserved."
      },
      {
        "q": "Does this vector rasterization require an active internet connection?",
        "a": "No, rendering is performed natively on your GPU/CPU via browser graphics APIs with instant offline support."
      }
    ]
  },
  {
    "id": "placeholder-generator",
    "slug": "placeholder-generator",
    "name": "Dummy Placeholder Image Generator",
    "englishName": "Dummy Placeholder Image Generator",
    "description": "Generate custom dummy placeholder images with custom dimensions, background colors, and labels.",
    "englishDescription": "Generate custom dummy placeholder images with custom dimensions, background colors, and labels.",
    "longDescription": "Interactive placeholder image creator for wireframes, mockups, and layout testing with PNG download.",
    "englishLongDescription": "Interactive placeholder image creator for wireframes, mockups, and layout testing with PNG download.",
    "category": "media",
    "icon": "Sparkles",
    "keywords": [
      "placeholder image",
      "dummy image",
      "gambar dummy",
      "wireframe placeholder",
      "mockup image"
    ],
    "features": [
      "Create custom dummy placeholder images with exact dimensions",
      "Custom background color, text color, and custom label",
      "Popular preset dimensions (Banner, Square, Thumbnail, Story)",
      "Instant PNG image download"
    ],
    "howToUse": [
      "Input target width and height in pixels.",
      "Pick background and font colors and enter a label.",
      "Download your PNG placeholder image."
    ],
    "faqs": [
      {
        "q": "What are placeholder dummy images typically used for?",
        "a": "For UI prototypes, mobile wireframes, and responsive layout templates before production photography is finalized."
      },
      {
        "q": "Can I customize dimensions, label text, and background palettes?",
        "a": "Yes, customize dimensions (e.g., 300x250, 1200x630), custom text labels, background colors, and typography."
      },
      {
        "q": "Which download and export formats are supported?",
        "a": "Download standard raster PNG files or copy Base64 Data URIs directly into your HTML/CSS code."
      },
      {
        "q": "Are standard advertising and social media aspect ratios included?",
        "a": "Yes, popular presets like Leaderboard (728x90), Medium Rectangle (300x250), and OpenGraph banners (1200x630) are preconfigured."
      }
    ]
  },
  {
    "id": "percentage-calculator",
    "slug": "percentage-calculator",
    "name": "Percentage & Discount Calculator",
    "englishName": "Percentage & Discount Calculator",
    "description": "Calculate percentage values, percentage increase/decrease, discounts, and ratio comparisons.",
    "englishDescription": "Calculate percentage values, percentage increase/decrease, discounts, and ratio comparisons.",
    "longDescription": "Comprehensive percentage calculator for financial calculations, retail discounts, markups, and statistics.",
    "englishLongDescription": "Comprehensive percentage calculator for financial calculations, retail discounts, markups, and statistics.",
    "category": "calc",
    "icon": "Percent",
    "badge": "Popular",
    "keywords": [
      "kalkulator persentase",
      "hitung diskon",
      "persen",
      "persentase kenaikan",
      "discount calculator"
    ],
    "features": [
      "Calculate what is X% of Y",
      "Percentage increase and decrease calculation",
      "Calculate original price before and after discount",
      "Ratio comparison and profit margin percentage"
    ],
    "howToUse": [
      "Select the percentage formula type you need.",
      "Enter the numbers in the corresponding fields.",
      "View the calculated result and step-by-step breakdown immediately."
    ],
    "faqs": [
      {
        "q": "Which percentage calculation formulas are included?",
        "a": "Percentage of a total, percentage change (increase/decrease), and reverse percentage calculations."
      },
      {
        "q": "What is the standard formula for percentage increase?",
        "a": "Formula: ((Final Value - Initial Value) / Initial Value) * 100%."
      },
      {
        "q": "Does the calculator accept floating-point decimal numbers?",
        "a": "Yes, high-precision decimal numbers and fractional percentages are supported seamlessly."
      },
      {
        "q": "How do I copy my percentage calculation results?",
        "a": "Results update in real-time as you type, and single-click copy buttons let you grab answers instantly."
      }
    ]
  },
  {
    "id": "aspect-ratio",
    "slug": "aspect-ratio",
    "name": "Aspect Ratio Calculator",
    "englishName": "Aspect Ratio Calculator",
    "description": "Calculate dimensions (width/height) based on aspect ratios (16:9, 4:3, 1:1, 21:9) with custom scaling.",
    "englishDescription": "Calculate dimensions (width/height) based on aspect ratios (16:9, 4:3, 1:1, 21:9) with custom scaling.",
    "longDescription": "Essential aspect ratio calculator for responsive web design, video production, and image cropping.",
    "englishLongDescription": "Essential aspect ratio calculator for responsive web design, video production, and image cropping.",
    "category": "calc",
    "icon": "Maximize",
    "keywords": [
      "aspect ratio",
      "aspek rasio",
      "16:9",
      "kalkulator rasio",
      "proporsi gambar"
    ],
    "features": [
      "Calculate dimensions based on standard aspect ratios (16:9, 4:3, 1:1, 21:9)",
      "Calculate custom aspect ratios from any two numbers",
      "Resize images or video dimensions while locking proportions",
      "Visual shape preview with dimension display"
    ],
    "howToUse": [
      "Select a common ratio or enter width and height.",
      "Change either dimension to automatically scale the other.",
      "Copy the calculated pixel dimensions."
    ],
    "faqs": [
      {
        "q": "What does Aspect Ratio represent in digital screens and media?",
        "a": "It is the proportional relationship between the width and height of an image or display canvas (e.g., 16:9, 4:3, 1:1)."
      },
      {
        "q": "When should I pick 16:9 versus 9:16 aspect ratios?",
        "a": "16:9 is standard for widescreen monitors and YouTube, while 9:16 is optimized for vertical TikTok, Reels, and Shorts videos."
      },
      {
        "q": "How do I calculate proportional height when resizing images?",
        "a": "Enter the target width; the calculator computes the exact proportional height preventing image distortion."
      },
      {
        "q": "Are industry-standard screen presets available?",
        "a": "Yes, standard presets including 16:9 (HD/4K), 4:3 (Traditional), 1:1 (Square), 21:9 (Cinematic Ultrawide), and 9:16 (Stories) are included."
      }
    ]
  },
  {
    "id": "timestamp-converter",
    "slug": "timestamp-converter",
    "name": "Unix Timestamp Converter",
    "englishName": "Unix Timestamp Converter",
    "description": "Convert Unix timestamps (seconds/milliseconds) to human-readable dates and vice-versa in local & UTC.",
    "englishDescription": "Convert Unix timestamps (seconds/milliseconds) to human-readable dates and vice-versa in local & UTC.",
    "longDescription": "Developer timestamp utility with live current Unix time clock, timezone formatting, and ISO string output.",
    "englishLongDescription": "Developer timestamp utility with live current Unix time clock, timezone formatting, and ISO string output.",
    "category": "calc",
    "icon": "Clock",
    "keywords": [
      "timestamp converter",
      "unix epoch",
      "konversi waktu unix",
      "epoch to date",
      "date to timestamp"
    ],
    "features": [
      "Convert Unix timestamp (seconds and milliseconds) to human date",
      "Convert human calendar date/time to Unix epoch seconds",
      "Live ticking clock showing current Unix timestamp",
      "Local time, UTC time, and ISO 8601 formatting"
    ],
    "howToUse": [
      "Enter a Unix timestamp number or pick a calendar date.",
      "View formatted date strings in local time and UTC.",
      "Click Copy to grab timestamp or formatted date."
    ],
    "faqs": [
      {
        "q": "What is a Unix Epoch Timestamp?",
        "a": "It represents the total count of elapsed seconds since January 1, 1970 at 00:00:00 UTC, the universal timestamp benchmark."
      },
      {
        "q": "Does this tool support both seconds and milliseconds?",
        "a": "Yes, it automatically parses whether your input is 10 digits (seconds) or 13 digits (milliseconds)."
      },
      {
        "q": "How does it convert UTC timestamps to local device timezones?",
        "a": "It calculates and displays both the global UTC time and your localized system time simultaneously."
      },
      {
        "q": "Can I grab the current live Unix timestamp with one click?",
        "a": "Yes, a dedicated \"Current Time\" button generates live updating epoch timestamps instantly."
      }
    ]
  },
  {
    "id": "unit-converter",
    "slug": "unit-converter",
    "name": "Universal Unit Converter",
    "englishName": "Universal Unit Converter",
    "description": "Convert measurement units across length, weight/mass, temperature, digital data, and area.",
    "englishDescription": "Convert measurement units across length, weight/mass, temperature, digital data, and area.",
    "longDescription": "Universal unit conversion tool supporting metric and imperial systems with high-precision arithmetic.",
    "englishLongDescription": "Universal unit conversion tool supporting metric and imperial systems with high-precision arithmetic.",
    "category": "calc",
    "icon": "Scale",
    "keywords": [
      "unit converter",
      "konverter satuan",
      "meter ke kaki",
      "kg ke lbs",
      "celsius ke fahrenheit",
      "byte to mb"
    ],
    "features": [
      "Convert units across Length, Weight, Temperature, and Digital Data",
      "Supports Metric and Imperial measurement systems",
      "High-precision mathematical conversion factors",
      "Instant two-way calculation"
    ],
    "howToUse": [
      "Choose the measurement category (e.g. Length or Weight).",
      "Select your source unit and destination unit.",
      "Enter a value to see the converted result instantly."
    ],
    "faqs": [
      {
        "q": "Which measurement categories are supported?",
        "a": "Length (meters, km, inches, feet, miles), Mass/Weight (kg, grams, pounds, ounces), and Temperature (Celsius, Fahrenheit, Kelvin)."
      },
      {
        "q": "What is the standard formula to convert Celsius to Fahrenheit?",
        "a": "Formula: (Celsius * 9/5) + 32. The converter calculates this instantly with decimal accuracy."
      },
      {
        "q": "Are metric-to-imperial conversion ratios scientifically accurate?",
        "a": "Yes, calculations rely on official NIST international conversion constants for exact precision."
      },
      {
        "q": "Can I swap input and output units with a single shortcut?",
        "a": "Yes, click the Swap button to reverse conversion directions instantly."
      }
    ]
  },
  {
    "id": "date-diff",
    "slug": "date-diff",
    "name": "Date Duration & Age Calculator",
    "englishName": "Date Duration & Age Calculator",
    "description": "Calculate exact time differences between two dates in years, months, weeks, days, hours, and minutes.",
    "englishDescription": "Calculate exact time differences between two dates in years, months, weeks, days, hours, and minutes.",
    "longDescription": "Accurate date duration calculator for project deadlines, age calculation, and schedule planning.",
    "englishLongDescription": "Accurate date duration calculator for project deadlines, age calculation, and schedule planning.",
    "category": "calc",
    "icon": "Calendar",
    "keywords": [
      "date diff",
      "selisih tanggal",
      "kalkulator umur",
      "hitung hari",
      "duration between dates"
    ],
    "features": [
      "Calculate exact duration between two dates",
      "Results broken down in years, months, weeks, days, hours, and minutes",
      "Total day count calculation for project milestones",
      "Optional inclusion of start and end days"
    ],
    "howToUse": [
      "Pick the starting date from the calendar.",
      "Pick the ending date.",
      "Read the detailed time elapsed breakdown below."
    ],
    "faqs": [
      {
        "q": "What are common practical uses for date difference calculators?",
        "a": "Calculating precise age (years, months, days), employment tenure, project deadlines, or countdown intervals."
      },
      {
        "q": "Does the calculation account for leap years and month lengths?",
        "a": "Yes, calendar calculations strictly account for leap years (February 29) and variable month lengths."
      },
      {
        "q": "Can I view total duration purely in days or weeks?",
        "a": "Yes, it provides both a decomposed summary (X years, Y months, Z days) and total cumulative days."
      },
      {
        "q": "Can I project a future date by adding a specific number of days?",
        "a": "Yes, enter an origin date and add or subtract day offsets to find the exact target calendar date."
      }
    ]
  },
  {
    "id": "password-generator",
    "slug": "password-generator",
    "name": "Strong Password Generator",
    "englishName": "Strong Password Generator",
    "description": "Generate cryptographically strong random passwords with custom length and character sets.",
    "englishDescription": "Generate cryptographically strong random passwords with custom length and character sets.",
    "longDescription": "Protect your accounts with randomized passwords generated locally via Web Cryptography API.",
    "englishLongDescription": "Protect your accounts with randomized passwords generated locally via Web Cryptography API.",
    "category": "security",
    "icon": "Lock",
    "badge": "Popular",
    "keywords": [
      "password generator",
      "kata sandi acak",
      "generate password",
      "strong password",
      "bikin sandi"
    ],
    "features": [
      "Cryptographically secure random password generation",
      "Custom length slider from 6 to 64 characters",
      "Toggles for uppercase, lowercase, numbers, and symbols",
      "Password strength meter and entropy calculation"
    ],
    "howToUse": [
      "Choose your desired character length.",
      "Check or uncheck numbers, symbols, and letter sets.",
      "Click Generate and copy your secure password."
    ],
    "faqs": [
      {
        "q": "How does this generator guarantee true cryptographic randomness?",
        "a": "It utilizes crypto.getRandomValues() from the browser Web Cryptography API rather than weak Math.random()."
      },
      {
        "q": "What is the recommended minimum password length for secure accounts?",
        "a": "Cybersecurity authorities recommend at least 14 to 16 characters mixing uppercase, lowercase, numbers, and symbols."
      },
      {
        "q": "Are generated passwords saved, cached, or transmitted to any database?",
        "a": "Never. Passwords exist purely in transient browser memory and vanish as soon as the tab is closed."
      },
      {
        "q": "Why should I exclude ambiguous characters like 0, O, l, and 1?",
        "a": "Ambiguous characters are easily misread on mobile screens or paper notes. A dedicated toggle removes them safely."
      }
    ]
  },
  {
    "id": "device-inspector",
    "slug": "device-inspector",
    "name": "Device & Browser Inspector",
    "englishName": "Device & Browser Inspector",
    "description": "Inspect your browser user-agent, screen resolution, pixel ratio, OS, and network connectivity.",
    "englishDescription": "Inspect your browser user-agent, screen resolution, pixel ratio, OS, and network connectivity.",
    "longDescription": "Real-time client device and browser diagnostics tool for web developers and QA testing.",
    "englishLongDescription": "Real-time client device and browser diagnostics tool for web developers and QA testing.",
    "category": "security",
    "icon": "Monitor",
    "keywords": [
      "device inspector",
      "user agent",
      "cek browser",
      "resolusi layar",
      "hardware info",
      "screen resolution"
    ],
    "features": [
      "Inspect screen resolution, viewport size, and pixel ratio",
      "Detect browser user-agent and operating system",
      "Device orientation and touch screen capability check",
      "Network connection type and online status"
    ],
    "howToUse": [
      "Open the page on any phone, tablet, or desktop.",
      "Read detailed technical hardware and display metrics.",
      "Click Copy All Specs to share diagnostics with support."
    ],
    "faqs": [
      {
        "q": "What hardware and software properties are detected?",
        "a": "Screen resolution (viewport and native), device pixel ratio, color depth, OS family, browser agent, network status, and orientation."
      },
      {
        "q": "Can this tool detect whether my laptop or monitor has touchscreen capabilities?",
        "a": "Yes, it queries navigator.maxTouchPoints to verify hardware touchscreen and stylus support."
      },
      {
        "q": "Why does the browser viewport resolution differ from physical monitor specs?",
        "a": "Viewport dimensions account for browser toolbars, OS taskbars, and high-DPI scaling multipliers."
      },
      {
        "q": "Is my hardware telemetry transmitted to any analytics network?",
        "a": "No. All hardware data is queried directly from local client-side window and navigator DOM APIs."
      }
    ]
  },
  {
    "id": "subnet-calculator",
    "slug": "subnet-calculator",
    "name": "IPv4 Subnet & CIDR Calculator",
    "englishName": "IPv4 Subnet & CIDR Calculator",
    "description": "Calculate IPv4 subnets, CIDR masks, network addresses, broadcast addresses, and usable host ranges.",
    "englishDescription": "Calculate IPv4 subnets, CIDR masks, network addresses, broadcast addresses, and usable host ranges.",
    "longDescription": "Network engineer utility to compute IP ranges, subnet masks, wildcard masks, and host capacities.",
    "englishLongDescription": "Network engineer utility to compute IP ranges, subnet masks, wildcard masks, and host capacities.",
    "category": "security",
    "icon": "Network",
    "keywords": [
      "subnet calculator",
      "cidr calculator",
      "ipv4 subnet",
      "network mask",
      "broadcast ip",
      "hitung ip"
    ],
    "features": [
      "Calculate IPv4 subnets from IP and CIDR mask (/0 to /32)",
      "Computes subnet mask, network address, and broadcast address",
      "Usable host IP address range and total host capacity",
      "Displays wildcard mask and binary representation"
    ],
    "howToUse": [
      "Enter an IPv4 address (e.g. 192.168.1.1).",
      "Select a CIDR prefix length (e.g. /24).",
      "View comprehensive subnet network parameters below."
    ],
    "faqs": [
      {
        "q": "What does CIDR notation represent in computer networking?",
        "a": "It denotes an IP address accompanied by a slash and the subnet prefix bit length (e.g., 192.168.1.0/24)."
      },
      {
        "q": "What network parameters does this calculator compute?",
        "a": "Network address, broadcast address, dotted-decimal subnet mask, usable host range, and total allocatable hosts."
      },
      {
        "q": "How many usable hosts exist in a standard /24 subnet?",
        "a": "A /24 subnet contains 256 addresses with 254 usable host IPs (allocating 1 for network ID and 1 for broadcast)."
      },
      {
        "q": "Does it support full Class A, B, and C private IPv4 ranges?",
        "a": "Yes, it supports the entire CIDR range from /0 through /32 across all IPv4 allocations."
      }
    ]
  },
  {
    "id": "meta-tag-generator",
    "slug": "meta-tag-generator",
    "name": "SEO Meta Tag & Open Graph Generator",
    "englishName": "SEO Meta Tag & Open Graph Generator",
    "description": "Generate SEO meta tags, Open Graph (Facebook/LinkedIn), and Twitter Cards with live snippet preview.",
    "englishDescription": "Generate SEO meta tags, Open Graph (Facebook/LinkedIn), and Twitter Cards with live snippet preview.",
    "longDescription": "All-in-one SEO and social card generator to maximize click-through rates and search engine rankings.",
    "englishLongDescription": "All-in-one SEO and social card generator to maximize click-through rates and search engine rankings.",
    "category": "security",
    "icon": "Share2",
    "badge": "Pro",
    "keywords": [
      "meta tag generator",
      "open graph",
      "seo tags",
      "twitter card",
      "meta tags html",
      "serp preview"
    ],
    "features": [
      "Generate HTML title, description, and keyword tags",
      "Open Graph meta tags for Facebook and LinkedIn",
      "Twitter Card meta tags with large image preview",
      "Copy clean HTML tags ready for your website <head>"
    ],
    "howToUse": [
      "Fill in your website title, description, URL, and image URL.",
      "Preview your social share cards in real time.",
      "Click Copy Meta Tags to paste into your HTML head."
    ],
    "faqs": [
      {
        "q": "Why are meta tags crucial for SEO and social media previews?",
        "a": "They specify title snippets, search descriptions for Google, and rich image preview cards when shared on social networks."
      },
      {
        "q": "What is the difference between standard SEO tags and Open Graph (OG)?",
        "a": "Standard meta tags serve search engine crawlers, while Open Graph tags define card previews for WhatsApp, Facebook, LinkedIn, and Twitter."
      },
      {
        "q": "What is the recommended pixel resolution for Open Graph images (og:image)?",
        "a": "The industry standard is 1200 x 630 pixels (1.91:1 aspect ratio) for crisp display across all social feeds."
      },
      {
        "q": "Where should I paste the generated snippet in my website source?",
        "a": "Copy the generated HTML tags and paste them directly into the <head> block of your HTML or layout component."
      }
    ]
  },
  {
    "id": "qris-generator",
    "slug": "qris-generator",
    "name": "QRIS Code Generator & Dynamic Converter",
    "englishName": "QRIS Code Generator & Dynamic Converter",
    "description": "Generate dynamic QRIS with custom transaction amounts, fees, and valid EMVCo CRC-16 checksums.",
    "englishDescription": "Generate dynamic QRIS with custom transaction amounts, fees, and valid EMVCo CRC-16 checksums.",
    "longDescription": "Standard-compliant QRIS generator and static-to-dynamic injector following Bank Indonesia & ASPI specifications.",
    "englishLongDescription": "Standard-compliant QRIS generator and static-to-dynamic injector following Bank Indonesia & ASPI specifications.",
    "category": "media",
    "icon": "QrCode",
    "badge": "Popular",
    "keywords": [
      "qris generator",
      "buat qris",
      "qris dinamis",
      "qris nominal",
      "emvco qris",
      "qris bca mandiri gopay",
      "crc16 qris",
      "cetak qris"
    ],
    "features": [
      "Generate dynamic QRIS with custom transaction amounts and fees",
      "Convert static QRIS to dynamic QRIS with valid CRC-16 checksum",
      "Compliant with Bank Indonesia & ASPI EMVCo standard specifications",
      "Official card preview layout with instant PNG download"
    ],
    "howToUse": [
      "Select \"Create New QRIS\" or \"Static to Dynamic QRIS\".",
      "Input merchant name, city, and transaction amount.",
      "Click Download QRIS to save your payment QR code."
    ],
    "faqs": [
      {
        "q": "What is the difference between static QRIS and this dynamic QRIS generator?",
        "a": "Static QRIS requires customers to manually type the transfer amount, while dynamic QRIS locks the exact amount automatically."
      },
      {
        "q": "Is modifying payload tags compliant with payment standards?",
        "a": "Yes, it strictly adheres to the official EMVCo Tag 54 specification and recalculates Tag 63 CRC-16 checksums faithfully."
      },
      {
        "q": "Why do online stores and cashier points prefer dynamic QRIS?",
        "a": "It eliminates payment typos, underpayments, and speeds up daily transaction reconciliation."
      },
      {
        "q": "How can I deliver the generated QRIS to my customers?",
        "a": "Display the code at checkout counters, share it as a high-res image via messaging apps, or embed it on invoices."
      }
    ]
  },
  {
    "id": "url-shortener",
    "slug": "url-shortener",
    "name": "Fast URL Shortener & Link Generator",
    "englishName": "Fast URL Shortener & Link Generator",
    "description": "Shorten long links instantly with one-click copy, download QR code, and local history tracking.",
    "englishDescription": "Shorten long links instantly with one-click copy, download QR code, and local history tracking.",
    "longDescription": "Fast, privacy-friendly URL shortener with zero ad redirects, instant QR code generator, and local history log.",
    "englishLongDescription": "Fast, privacy-friendly URL shortener with zero ad redirects, instant QR code generator, and local history log.",
    "category": "dev",
    "icon": "Link",
    "badge": "New",
    "keywords": [
      "pemendek url",
      "perpendek url",
      "url shortener",
      "short link",
      "tinyurl",
      "link ringkas",
      "link pendek",
      "qr link"
    ],
    "features": [
      "Shorten long links instantly with one click",
      "Automatic downloadable QR code for shortened link",
      "Local link history saved in your browser",
      "Zero advertising redirect pages or delay countdowns"
    ],
    "howToUse": [
      "Paste your long URL into the input field.",
      "Click \"Shorten URL\" to get your compact link.",
      "Copy the shortened link or download the generated QR code."
    ],
    "faqs": [
      {
        "q": "Why are shortened links preferable to lengthy URLs?",
        "a": "Short links look clean in social media bios, print collateral, SMS campaigns, and messaging chats."
      },
      {
        "q": "Do shortened links created here have an expiration date?",
        "a": "No, shortened URLs remain active indefinitely as long as public domain shortener backbones operate."
      },
      {
        "q": "Does the shortened link redirect directly without landing ads?",
        "a": "Yes, redirection uses direct 301/302 redirects sending users straight to your destination without interstitial ads."
      },
      {
        "q": "Can I shorten WhatsApp click-to-chat links containing prefilled messages?",
        "a": "Yes, paste any full https://wa.me/... URL with encoded parameters to generate a clean short link."
      }
    ]
  },
  {
    "id": "barcode-generator",
    "slug": "barcode-generator",
    "name": "Universal Barcode Generator",
    "englishName": "Universal Barcode Generator",
    "description": "Generate custom printable barcodes including Code 128, EAN-13, EAN-8, UPC, Code 39 in vector SVG or high-resolution PNG.",
    "englishDescription": "Generate custom printable barcodes including Code 128, EAN-13, EAN-8, UPC, Code 39 in vector SVG or high-resolution PNG.",
    "longDescription": "Universal client-side barcode maker for retail, warehouse, and inventory management with full mobile-friendly layout and high-DPI print export.",
    "englishLongDescription": "Universal client-side barcode maker for retail, warehouse, and inventory management with full mobile-friendly layout and high-DPI print export.",
    "category": "media",
    "icon": "Barcode",
    "badge": "New",
    "keywords": [
      "barcode generator",
      "buat barcode",
      "code 128",
      "ean 13",
      "upc",
      "code 39",
      "cetak barcode",
      "barcode toko"
    ],
    "features": [
      "Supports Code 128, EAN-13, EAN-8, UPC-A, Code 39, ITF-14, and Pharmacode",
      "Download sharp vector SVG or high-resolution PNG",
      "Full responsive display optimized for both mobile smartphones and desktop screens",
      "Custom bar colors, background colors, height, and display text toggle",
      "100% Client-side — private and secure"
    ],
    "howToUse": [
      "Enter the product code, number, or inventory text.",
      "Choose the desired barcode symbology standard.",
      "Adjust height, bar width, and colors as needed.",
      "Click \"Download High-Res PNG\" or \"SVG Vector\" to save for printing."
    ],
    "faqs": [
      {
        "q": "Which barcode formats are supported by this generator?",
        "a": "Code 128 (alphanumeric), EAN-13 & EAN-8 (retail goods), UPC-A (US standard), Code 39, ITF-14, and Pharmacode."
      },
      {
        "q": "Which barcode symbology is best for warehouse inventory?",
        "a": "Code 128 is widely favored for enterprise inventory because it encodes letters, numbers, and symbols compactly."
      },
      {
        "q": "Why does EAN-13 strictly require 12 or 13 digits?",
        "a": "EAN-13 is an international retail standard where the 13th digit is a mathematically calculated check digit."
      },
      {
        "q": "What download formats are provided for barcode printing?",
        "a": "You can export crisp PNG bitmaps or resolution-independent SVG vector files for high-DPI label printers."
      }
    ]
  },
  {
    "id": "invoice-generator",
    "slug": "invoice-generator",
    "name": "Free Invoice & Receipt Maker",
    "englishName": "Free Invoice & Receipt Maker",
    "description": "Create clean professional invoices and receipts with instant printable view and high-quality PDF download without watermark.",
    "englishDescription": "Create clean professional invoices and receipts with instant printable view and high-quality PDF download without watermark.",
    "longDescription": "Simple, privacy-friendly online invoice generator for freelancers, small businesses, and shops with multi-currency and auto tax calculations.",
    "englishLongDescription": "Simple, privacy-friendly online invoice generator for freelancers, small businesses, and shops with multi-currency and auto tax calculations.",
    "category": "calc",
    "icon": "Receipt",
    "badge": "New",
    "keywords": [
      "invoice generator",
      "buat nota",
      "faktur penjualan",
      "kwitansi",
      "cetak invoice",
      "nota toko",
      "tagihan pdf"
    ],
    "features": [
      "Clean, watermark-free professional invoice layout",
      "Automatic calculations for subtotal, tiered discounts, taxes, and grand totals",
      "Supports multiple currencies: USD ($), EUR (€), IDR (Rp), SGD (S$), GBP (£)",
      "Direct A4 PDF download or browser print mode",
      "Runs completely client-side in your browser for absolute privacy"
    ],
    "howToUse": [
      "Enter invoice number, issue date, and due date.",
      "Fill in your business details and the client contact information.",
      "Add items, descriptions, quantity, and unit price.",
      "Set tax rate or discount percentage if applicable.",
      "Click \"Download PDF\" to generate and save your official invoice."
    ],
    "faqs": [
      {
        "q": "Is my financial or customer invoicing data stored on external servers?",
        "a": "No. All invoice creation and calculations run purely inside your browser memory for total business confidentiality."
      },
      {
        "q": "Which export formats are available for completed invoices?",
        "a": "You can export print-ready PDF documents or sharp high-resolution JPG images (1240px width)."
      },
      {
        "q": "Can I configure tax rates and discount subtotals?",
        "a": "Yes, enter tax percentages and discount values to have grand totals computed automatically."
      },
      {
        "q": "Which global currency symbols can be selected?",
        "a": "It supports Indonesian Rupiah (Rp), US Dollar ($), Euro (€), British Pound (£), and other major global currencies."
      }
    ]
  },
  {
    "id": "discount-calculator",
    "slug": "discount-calculator",
    "name": "Discount & Profit Margin Calculator",
    "englishName": "Discount & Profit Margin Calculator",
    "description": "Calculate tiered discounts, coupon savings, sales tax, profit margin percentage, and optimal selling markup price.",
    "englishDescription": "Calculate tiered discounts, coupon savings, sales tax, profit margin percentage, and optimal selling markup price.",
    "longDescription": "Essential financial calculator for shoppers and merchants: calculate real final prices after discounts and optimal profit margins from cost.",
    "englishLongDescription": "Essential financial calculator for shoppers and merchants: calculate real final prices after discounts and optimal profit margins from cost.",
    "category": "calc",
    "icon": "TrendingUp",
    "badge": "New",
    "keywords": [
      "kalkulator diskon",
      "hitung diskon bertingkat",
      "margin laba",
      "markup harga",
      "hitung ppn",
      "profit margin"
    ],
    "features": [
      "Calculate multi-tier compounded discounts (e.g. 50% + 20%)",
      "Flat voucher coupon deduction and tax/VAT calculation",
      "Summary of total savings and effective real discount percentage",
      "Profit margin & selling price markup calculator based on cost (COGS)"
    ],
    "howToUse": [
      "Select between \"Discounts & Promo\" or \"Profit Margin & Markup\" tabs.",
      "Enter the base retail price or your product cost.",
      "Set discount tiers or target profit margins.",
      "Review the final net payable amount and detailed step-by-step breakdown."
    ],
    "faqs": [
      {
        "q": "Does this calculator support tiered multi-stage discounts (e.g., 50% + 20%)?",
        "a": "Yes, it computes compound tiered retail discounts accurately without manual multi-step calculations."
      },
      {
        "q": "Can I calculate original prices from a discounted tag (Reverse Discount)?",
        "a": "Yes, input the final discounted price and discount percentage to find the original pre-sale figure."
      },
      {
        "q": "What is the fundamental difference between Margin and Markup?",
        "a": "Markup is profit percentage added over cost, while Margin is profit percentage relative to total selling price."
      },
      {
        "q": "Does it display the exact monetary savings amount?",
        "a": "Yes, the tool calculates both the final payable price and the exact cash amount saved."
      }
    ]
  },
  {
    "id": "pdf-merger",
    "slug": "pdf-merger",
    "name": "PDF Merger & Page Splitter",
    "englishName": "PDF Merger & Page Splitter",
    "description": "Merge multiple PDF files into one single document or extract selected page ranges safely in your browser offline.",
    "englishDescription": "Merge multiple PDF files into one single document or extract selected page ranges safely in your browser offline.",
    "longDescription": "Client-side PDF combiner and page extractor using web assembly. Your confidential documents are never sent across the network.",
    "englishLongDescription": "Client-side PDF combiner and page extractor using web assembly. Your confidential documents are never sent across the network.",
    "category": "media",
    "icon": "Combine",
    "badge": "New",
    "keywords": [
      "gabung pdf",
      "merge pdf",
      "pisah pdf",
      "split pdf",
      "combine pdf",
      "ekstrak halaman pdf"
    ],
    "features": [
      "Combine multiple PDF documents into one single file",
      "Easily reorder files up or down before merging",
      "Split & extract specific pages or custom ranges (e.g. 1-3, 5, 8)",
      "100% processed in browser with zero server uploads"
    ],
    "howToUse": [
      "Choose whether to \"Merge PDFs\" or \"Split / Extract\".",
      "Upload your PDF documents from your device.",
      "Reorder documents or input page numbers to extract.",
      "Click the action button to process and download your new PDF."
    ],
    "faqs": [
      {
        "q": "How many PDF files can be merged into a single document?",
        "a": "You can combine dozens of PDFs simultaneously bounded only by your local browser memory limits."
      },
      {
        "q": "Are private financial or legal PDF files kept confidential?",
        "a": "100% private. File merging executes purely on your CPU via local WebAssembly without uploading files anywhere."
      },
      {
        "q": "Can I split or extract specific pages from a master PDF?",
        "a": "Yes, the Split feature lets you extract custom page ranges (e.g., pages 1-5 or individual pages) cleanly."
      },
      {
        "q": "Can I reorder PDF files before initiating the merge process?",
        "a": "Yes, arrange, reorder, or remove files in your queue easily before compiling the final document."
      }
    ]
  },
  {
    "id": "webp-converter",
    "slug": "webp-converter",
    "name": "WebP, PNG & JPG Image Converter",
    "englishName": "WebP, PNG & JPG Image Converter",
    "description": "Convert WebP images to PNG, JPG or vice versa in bulk with fine quality compression controls.",
    "englishDescription": "Convert WebP images to PNG, JPG or vice versa in bulk with fine quality compression controls.",
    "longDescription": "Lightning-fast client-side image format transformer supporting modern WebP, PNG, and JPEG with instant batch downloading.",
    "englishLongDescription": "Lightning-fast client-side image format transformer supporting modern WebP, PNG, and JPEG with instant batch downloading.",
    "category": "media",
    "icon": "Image",
    "badge": "New",
    "keywords": [
      "webp to png",
      "webp to jpg",
      "ubah format webp",
      "konverter webp",
      "gambar webp",
      "png to webp"
    ],
    "features": [
      "Bidirectional conversion: WebP to PNG/JPG and PNG/JPG to WebP",
      "Batch conversion of multiple image files at once",
      "Compression quality slider to reduce file sizes up to 80%",
      "Download individual images or batch download all converted files"
    ],
    "howToUse": [
      "Select your desired output format (WebP, PNG, or JPG).",
      "Adjust the image quality slider.",
      "Upload or drag and drop your image files.",
      "Download your converted optimized images."
    ],
    "faqs": [
      {
        "q": "What are the primary benefits of converting JPG and PNG images to WebP?",
        "a": "WebP delivers 25% to 35% smaller file sizes while preserving crisp visual clarity for faster web page loads."
      },
      {
        "q": "Do modern web browsers natively support the WebP image format?",
        "a": "Yes, over 97% of modern browsers worldwide (Chrome, Safari, Edge, Firefox, mobile browsers) fully support WebP."
      },
      {
        "q": "Can I batch convert multiple images at the same time?",
        "a": "Yes, upload multiple images together and batch convert them instantly with one click."
      },
      {
        "q": "Is alpha transparency preserved when converting transparent PNGs to WebP?",
        "a": "Yes, WebP includes lossless alpha channel support, keeping transparent backgrounds intact."
      }
    ]
  },
  {
    "id": "css-gradient",
    "slug": "css-gradient",
    "name": "CSS Gradient & Glassmorphism Generator",
    "englishName": "CSS Gradient & Glassmorphism Generator",
    "description": "Design modern linear/radial CSS gradients and frosted glassmorphism blur cards with instant copy-ready CSS code.",
    "englishDescription": "Design modern linear/radial CSS gradients and frosted glassmorphism blur cards with instant copy-ready CSS code.",
    "longDescription": "Visual CSS gradient builder and glassmorphism designer with presets, 360-degree angle control, multi-color stops, and backdrop blur.",
    "englishLongDescription": "Visual CSS gradient builder and glassmorphism designer with presets, 360-degree angle control, multi-color stops, and backdrop blur.",
    "category": "dev",
    "icon": "Palette",
    "badge": "New",
    "keywords": [
      "css gradient",
      "generator gradasi",
      "glassmorphism css",
      "frosted glass",
      "background css",
      "linear gradient"
    ],
    "features": [
      "Linear (0-360 degree angle) and Radial gradient modes",
      "Up to 3 color stops with precise color pickers",
      "Glassmorphism frosted glass overlay with blur, opacity, and glow border",
      "Curated modern color presets and random palette generator",
      "One-click CSS code copy for immediate use in stylesheets"
    ],
    "howToUse": [
      "Select Linear or Radial gradient and set the direction angle.",
      "Customize color stops or click a preset.",
      "Toggle Glassmorphism if you want a frosted glass card effect.",
      "Click \"Copy CSS Code\" to paste directly into your project."
    ],
    "faqs": [
      {
        "q": "Which CSS gradient types can be generated?",
        "a": "It supports Linear Gradients (with custom degree angles) and Radial Gradients (circular spreading)."
      },
      {
        "q": "Does it include modern Glassmorphism presets?",
        "a": "Yes, preset blurred glass effects with CSS backdrop-filter: blur() configurations are built-in."
      },
      {
        "q": "Can I add multiple color stops to create complex palettes?",
        "a": "Yes, add, slide, and remove color stops freely to design rich multi-tone gradients."
      },
      {
        "q": "How do I apply the generated gradient into my Tailwind CSS project?",
        "a": "Copy standard CSS rules or grab preformatted inline styles and Tailwind utility classes directly."
      }
    ]
  },
  {
    "id": "json-to-csv",
    "slug": "json-to-csv",
    "name": "JSON to CSV & Excel Converter",
    "englishName": "JSON to CSV & Excel Converter",
    "description": "Convert JSON array data to CSV spreadsheet for Microsoft Excel, or parse CSV text back to structured JSON format.",
    "englishDescription": "Convert JSON array data to CSV spreadsheet for Microsoft Excel, or parse CSV text back to structured JSON format.",
    "longDescription": "Bidirectional JSON and CSV data transformer with automatic column discovery, preview data table, and instant file export.",
    "englishLongDescription": "Bidirectional JSON and CSV data transformer with automatic column discovery, preview data table, and instant file export.",
    "category": "dev",
    "icon": "FileSpreadsheet",
    "badge": "New",
    "keywords": [
      "json to csv",
      "csv to json",
      "konversi json ke excel",
      "parse json csv",
      "tabel json"
    ],
    "features": [
      "Two-way conversion: JSON to CSV and CSV to JSON",
      "Automatic column discovery for complex nested object arrays",
      "Interactive preview table displaying row counts and structured columns",
      "Direct file export as .csv or .json"
    ],
    "howToUse": [
      "Paste your JSON array or CSV text into the editor.",
      "Review the real-time conversion and interactive table preview.",
      "Click \"Copy\" or \"Download File\" to save your data."
    ],
    "faqs": [
      {
        "q": "Does this tool support two-way conversion between JSON and CSV?",
        "a": "Yes, seamlessly convert JSON arrays into CSV spreadsheets or parse raw CSV back into formatted JSON."
      },
      {
        "q": "How does the converter handle nested JSON objects?",
        "a": "Nested fields are intelligently flattened using dot notation in headers to preserve table column clarity."
      },
      {
        "q": "Can I export the output directly as a downloadable .csv file?",
        "a": "Yes, copy the output to your clipboard or download it directly as an Excel-compatible .csv file."
      },
      {
        "q": "Is confidential corporate tabular data safe from leaks?",
        "a": "100% secure. Parsing and table rendering run in browser memory without sending data to external APIs."
      }
    ]
  },
  {
    "id": "cron-builder",
    "slug": "cron-builder",
    "name": "Cron Expression Schedule Builder",
    "englishName": "Cron Expression Schedule Builder",
    "description": "Generate and understand cron schedule expressions visually with clear natural human-readable descriptions and quick presets.",
    "englishDescription": "Generate and understand cron schedule expressions visually with clear natural human-readable descriptions and quick presets.",
    "longDescription": "Visual cron expression generator with 5 time parameters, common schedule presets, and human-friendly translations for DevOps engineers.",
    "englishLongDescription": "Visual cron expression generator with 5 time parameters, common schedule presets, and human-friendly translations for DevOps engineers.",
    "category": "dev",
    "icon": "Clock",
    "badge": "New",
    "keywords": [
      "cron builder",
      "cron expression",
      "jadwal cron",
      "crontab generator",
      "cron job",
      "linux cron"
    ],
    "features": [
      "Visual editor for 5 standard cron parameters: Minute, Hour, Day, Month, Weekday",
      "Instant human-readable English and Indonesian schedule description",
      "Common cron presets (Every minute, Every 15 min, Midnight, Weekly, Monthly)",
      "One-click copy to crontab, GitHub Actions, or cloud schedulers"
    ],
    "howToUse": [
      "Select a quick preset or adjust individual time sliders.",
      "Read the clear natural language schedule explanation.",
      "Click \"Copy Syntax\" to paste into your server configuration."
    ],
    "faqs": [
      {
        "q": "Which cron standards are supported by this builder?",
        "a": "It produces standard universal 5-field Linux crontab syntax (Minute, Hour, Day, Month, Day of Week)."
      },
      {
        "q": "Does it translate complex cron syntax into human-readable text?",
        "a": "Yes, real-time natural language explanations in both English and Indonesian describe the exact schedule."
      },
      {
        "q": "Can the generated expressions be deployed in GitHub Actions or AWS EventBridge?",
        "a": "Yes, standard 5-field cron syntax is compatible with GitHub Actions, AWS, GCP, and Kubernetes CronJobs."
      },
      {
        "q": "Are common recurring presets included for rapid scheduling?",
        "a": "Yes, one-click presets like \"Every 15 Minutes\", \"Hourly\", \"Midnight Daily\", and \"Weekly Rotation\" are preconfigured."
      }
    ]
  },
  {
    "id": "resume-builder",
    "slug": "resume-builder",
    "name": "ATS-Friendly Resume & CV Builder",
    "englishName": "ATS-Friendly Resume & CV Builder",
    "description": "Create a clean, single-column ATS-compliant resume or CV with selectable PDF export directly in your browser.",
    "englishDescription": "Create a clean, single-column ATS-compliant resume or CV with selectable PDF export directly in your browser.",
    "longDescription": "Build an Applicant Tracking System (ATS) ready resume or CV using a structured single-column layout, standard headings, selectable vector text PDF export (A4/Letter), plain-text ATS verification copy, and local browser auto-save with zero server uploads.",
    "englishLongDescription": "Build an Applicant Tracking System (ATS) ready resume or CV using a structured single-column layout, standard headings, selectable vector text PDF export (A4/Letter), plain-text ATS verification copy, and local browser auto-save with zero server uploads.",
    "category": "text",
    "icon": "FileText",
    "badge": "New",
    "keywords": [
      "ats resume builder",
      "ats cv maker",
      "free resume builder pdf",
      "single column resume",
      "cv creator no watermark",
      "applicant tracking system resume"
    ],
    "features": [
      "True selectable vector text PDF export (A4 & US Letter) readable by Workday, Greenhouse, Lever, and Taleo",
      "Single-column layout with standard ATS-recognized headings (Summary, Work Experience, Projects, Education, Skills, Certifications)",
      "One-click \"Copy ATS Text\" to verify exact plain-text parsing order",
      "Automatic local browser draft saving so you never lose edits, with zero server uploads"
    ],
    "howToUse": [
      "Choose your paper format (A4 or US Letter), font style (Sans-Serif or Classic Serif), and heading color.",
      "Fill in your contact header, summary, work experience bullets, education, and skills (or start from the built-in sample).",
      "Review the live single-column ATS preview in real time.",
      "Click \"Download PDF\" for a clean watermark-free CV or \"Copy ATS Text\" to inspect raw parser output."
    ],
    "faqs": [
      {
        "q": "Why does this resume builder produce better ATS compatibility than graphic design tools?",
        "a": "Graphic design tools often export flattened images or multi-column text boxes that scramble reading order in Applicant Tracking Systems. This builder renders a linear, single-column vector PDF with selectable text and standard section headers."
      },
      {
        "q": "Does the exported PDF contain any HakaTools watermark or require sign-up?",
        "a": "No. Your exported PDF is 100% watermark-free, free to download unlimited times, and requires zero account creation."
      },
      {
        "q": "Is my personal contact information or work history uploaded to a server?",
        "a": "Never. Everything runs 100% locally in your browser, and drafts are stored only in your device's localStorage."
      },
      {
        "q": "Can I export both A4 and US Letter sizes?",
        "a": "Yes. Switch between A4 (standard internationally) and US Letter (standard in North America) at any time before exporting your PDF."
      }
    ]
  },
  {
    "id": "pdf-to-jpg",
    "slug": "pdf-to-jpg",
    "name": "PDF to JPG & PNG Converter",
    "englishName": "PDF to JPG & PNG Converter",
    "description": "Convert every PDF page into crisp JPG or PNG images directly in your browser with custom resolution scaling.",
    "englishDescription": "Convert every PDF page into crisp JPG or PNG images directly in your browser with custom resolution scaling.",
    "longDescription": "Render PDF documents into downloadable high-resolution JPG or lossless PNG image files completely offline inside your browser using Mozilla PDF.js with zero remote file uploads.",
    "englishLongDescription": "Render PDF documents into downloadable high-resolution JPG or lossless PNG image files completely offline inside your browser using Mozilla PDF.js with zero remote file uploads.",
    "category": "media",
    "icon": "FileImage",
    "badge": "New",
    "keywords": [
      "pdf to jpg",
      "pdf to png",
      "convert pdf to image",
      "extract pdf pages as images",
      "pdf renderer",
      "pdf to jpeg"
    ],
    "features": [
      "Supports both compressed JPG and lossless PNG output formats",
      "Adjustable render resolution scale (1.0x Standard, 1.5x HD, 2.0x Ultra High-Res)",
      "Live grid preview of every page with exact pixel dimensions and estimated size",
      "Download individual pages or trigger batch download of all converted pages"
    ],
    "howToUse": [
      "Select your desired image format (JPG or PNG) and resolution scale.",
      "Click or drop your PDF document into the upload zone.",
      "Inspect each rendered page card and dimensions.",
      "Click \"Download JPG/PNG\" on individual pages or \"Download All\"."
    ],
    "faqs": [
      {
        "q": "Are my confidential PDF files uploaded to a server during conversion?",
        "a": "No. Pages are decoded and rasterized locally inside your browser using WebAssembly and HTML5 Canvas."
      },
      {
        "q": "Can I convert multi-page PDFs into separate image files?",
        "a": "Yes. Every page of your PDF is rendered into its own image card so you can download one page or all pages at once."
      },
      {
        "q": "Which output format should I choose: JPG or PNG?",
        "a": "Choose JPG for smaller file sizes and photographs, or PNG for crisp text screenshots and lossless graphics."
      },
      {
        "q": "How do I get sharper text output in the converted images?",
        "a": "Switch the Render Resolution setting to 1.5x HD or 2.0x Ultra High-Res and click \"Re-render Pages\"."
      }
    ]
  },
  {
    "id": "compress-pdf",
    "slug": "compress-pdf",
    "name": "Compress PDF Optimizer",
    "englishName": "Compress PDF Optimizer",
    "description": "Shrink heavy PDF documents in your browser using lossless stream trimming or balanced image quality optimization.",
    "englishDescription": "Shrink heavy PDF documents in your browser using lossless stream trimming or balanced image quality optimization.",
    "longDescription": "Reduce oversized PDF files to meet email attachment or portal upload limits directly on your device. Choose between lossless metadata/object stream trimming or adjustable DPI image compression.",
    "englishLongDescription": "Reduce oversized PDF files to meet email attachment or portal upload limits directly on your device. Choose between lossless metadata/object stream trimming or adjustable DPI image compression.",
    "category": "media",
    "icon": "Minimize2",
    "badge": "New",
    "keywords": [
      "compress pdf",
      "reduce pdf size",
      "shrink pdf online",
      "pdf compressor client side",
      "optimize pdf",
      "smaller pdf"
    ],
    "features": [
      "Four optimization presets: Lossless Stream Trim, Light, Recommended, and Strong Compression",
      "Instant before-and-after file size comparison with percentage savings",
      "100% private in-browser execution — sensitive contracts and IDs never leave your device",
      "Preserves original page dimensions and orientation across all pages"
    ],
    "howToUse": [
      "Pick a compression preset (use Lossless for pure text PDFs, or Balanced/Strong for image-heavy scans).",
      "Select or drag your PDF document into the dropzone.",
      "Click \"Compress & Download PDF\" and review the size reduction summary."
    ],
    "faqs": [
      {
        "q": "Which compression mode preserves selectable vector text?",
        "a": "Lossless Stream Trim keeps all vector text, fonts, and selectable content intact while stripping redundant metadata and packing object streams."
      },
      {
        "q": "When should I use Balanced or Strong Compression instead of Lossless?",
        "a": "Use Balanced or Strong Compression for scanned PDFs, image portfolios, or photo exports where large embedded images dominate file size."
      },
      {
        "q": "Why might an already compressed text PDF shrink only slightly?",
        "a": "Text-only PDFs are already tiny. Image optimization yields the largest savings (often 40% to 80%) on scanned documents and slide decks."
      },
      {
        "q": "Is there a file count limit or watermark?",
        "a": "No. You can compress unlimited PDF files free of charge with zero watermarks."
      }
    ]
  },
  {
    "id": "organize-pdf",
    "slug": "organize-pdf",
    "name": "Rotate & Organize PDF Pages",
    "englishName": "Rotate & Organize PDF Pages",
    "description": "Visually reorder, rotate 90°/180°, duplicate, reverse, or delete individual PDF pages locally.",
    "englishDescription": "Visually reorder, rotate 90°/180°, duplicate, reverse, or delete individual PDF pages locally.",
    "longDescription": "Inspect visual page thumbnails of any PDF document, fix upside-down scans with one-click rotation, rearrange page order, duplicate sheets, or remove unwanted pages before saving a clean new PDF.",
    "englishLongDescription": "Inspect visual page thumbnails of any PDF document, fix upside-down scans with one-click rotation, rearrange page order, duplicate sheets, or remove unwanted pages before saving a clean new PDF.",
    "category": "media",
    "icon": "RotateCw",
    "badge": "New",
    "keywords": [
      "rotate pdf",
      "organize pdf",
      "reorder pdf pages",
      "delete pdf pages",
      "fix sideways pdf",
      "rearrange pdf"
    ],
    "features": [
      "Real visual thumbnail grid for every page in your document",
      "Rotate individual pages or rotate every page simultaneously (+90° / -90°)",
      "Move pages left/right, reverse the entire document order, duplicate, or delete pages",
      "Non-destructive vector page assembly powered by pdf-lib directly in-browser"
    ],
    "howToUse": [
      "Upload your PDF file to generate instant visual page thumbnails.",
      "Use the per-page controls to rotate, shift order, duplicate, or remove pages, or use the top bulk-action buttons.",
      "Click \"Save & Download PDF\" to export your reorganized document."
    ],
    "faqs": [
      {
        "q": "Does rotating or reordering pages degrade PDF text or image quality?",
        "a": "No. Page reordering and rotation modify the PDF page structure directly without re-encoding or blurring text and vector graphics."
      },
      {
        "q": "Can I fix a single sideways page without rotating the rest of the PDF?",
        "a": "Yes. Each page card has its own rotate button alongside top-bar bulk actions to rotate all pages at once."
      },
      {
        "q": "Can I remove blank or unwanted pages before downloading?",
        "a": "Yes. Click the trash icon on any thumbnail card to exclude that page from the exported PDF."
      },
      {
        "q": "Are my uploaded documents saved anywhere online?",
        "a": "Never. Both thumbnail rendering and final PDF assembly happen purely inside your local browser session."
      }
    ]
  },
  {
    "id": "watermark-pdf",
    "slug": "watermark-pdf",
    "name": "Watermark PDF Stamping Tool",
    "englishName": "Watermark PDF Stamping Tool",
    "description": "Stamp custom text watermarks across every PDF page with opacity, rotation angle, color, and live preview.",
    "englishDescription": "Stamp custom text watermarks across every PDF page with opacity, rotation angle, color, and live preview.",
    "longDescription": "Protect drafts, proposals, and proprietary PDFs by stamping crisp centered, tiled, header, or footer watermarks across all pages locally in your browser with real-time Page 1 preview.",
    "englishLongDescription": "Protect drafts, proposals, and proprietary PDFs by stamping crisp centered, tiled, header, or footer watermarks across all pages locally in your browser with real-time Page 1 preview.",
    "category": "media",
    "icon": "Stamp",
    "badge": "New",
    "keywords": [
      "watermark pdf",
      "add watermark to pdf",
      "stamp confidential pdf",
      "pdf watermark free",
      "draft stamp pdf"
    ],
    "features": [
      "Four layout presets: Centered Diagonal Stamp, Tiled Grid, Top Header, and Bottom Footer",
      "Fine sliders for font size (16-80pt), opacity (10-95%), rotation (-60° to +60°), and custom color",
      "Live Page 1 overlay preview before processing the entire document",
      "Zero server uploads — stamps apply locally to unlimited pages"
    ],
    "howToUse": [
      "Upload your PDF document to load the live Page 1 preview.",
      "Type your watermark text (e.g., CONFIDENTIAL, DRAFT, or company name).",
      "Choose Centered, Tiled Grid, Header, or Footer layout and tweak size, angle, color, and opacity.",
      "Click \"Apply Watermark & Download\" to export your stamped PDF."
    ],
    "faqs": [
      {
        "q": "Will the watermark apply to every page of a multi-page PDF?",
        "a": "Yes. Your chosen text, opacity, angle, and layout are stamped consistently across every page in the document."
      },
      {
        "q": "What opacity level works best so the underlying document remains readable?",
        "a": "An opacity between 20% and 35% provides a clearly visible mark without obscuring important body text."
      },
      {
        "q": "Does adding a watermark rasterize selectable text in my PDF?",
        "a": "No. The watermark is drawn cleanly on top of existing PDF vector layers, preserving original text selectability."
      },
      {
        "q": "Can I use Tiled Grid mode for stronger leak deterrence?",
        "a": "Yes. Tiled Grid repeats the angled stamp evenly across each page from corner to corner."
      }
    ]
  },
  {
    "id": "pdf-page-numbers",
    "slug": "pdf-page-numbers",
    "name": "PDF Page Numbers Adder",
    "englishName": "PDF Page Numbers Adder",
    "description": "Insert clean page numbers into PDF documents with custom position, format, margin, and starting page.",
    "englishDescription": "Insert clean page numbers into PDF documents with custom position, format, margin, and starting page.",
    "longDescription": "Add structured page numbering (e.g., 1, 1 / 10, Page 1 of 10) to reports, contracts, and merged PDFs with flexible corner placement, cover-page skip support, color options, and instant preview.",
    "englishLongDescription": "Add structured page numbering (e.g., 1, 1 / 10, Page 1 of 10) to reports, contracts, and merged PDFs with flexible corner placement, cover-page skip support, color options, and instant preview.",
    "category": "media",
    "icon": "Hash",
    "badge": "New",
    "keywords": [
      "pdf page numbers",
      "add page numbers to pdf",
      "number pdf pages",
      "paginate pdf free",
      "bates numbering basic"
    ],
    "features": [
      "6 placement presets: Top/Bottom Left, Center, or Right",
      "4 numbering formats: Number Only, Fraction (1 / N), Page N, and Page N of Total",
      "Skip cover sheets by specifying \"Apply From Page #\" and custom starting number",
      "Custom font size, edge margin (pt), color picker, and live placement badge preview"
    ],
    "howToUse": [
      "Upload your PDF document from your device.",
      "Pick one of the 6 margin positions and select your preferred numbering format.",
      "Optionally skip the cover page by setting \"Apply From Page #\" to 2.",
      "Click \"Add Page Numbers & Download PDF\" to save the paginated document."
    ],
    "faqs": [
      {
        "q": "Can I skip the title or cover page when numbering my PDF?",
        "a": "Yes. Set \"Apply From Page #\" to 2 (or any page number) and keep \"First Displayed Number\" at 1 so numbering starts cleanly after your cover page."
      },
      {
        "q": "How do I avoid overlapping existing footer text on my PDF?",
        "a": "Lower the Edge Margin slider toward 16pt-20pt or place page numbers in a clear top header or opposite corner."
      },
      {
        "q": "Does pagination support PDFs created by Merge PDF?",
        "a": "Yes. Combined documents from Merge PDF often lack unified numbering, making this tool ideal as a final finishing step."
      },
      {
        "q": "Are page numbers added as crisp vector text?",
        "a": "Yes. Standard Helvetica PDF vector glyphs are drawn cleanly on each selected page."
      }
    ]
  },
  {
    "id": "sign-pdf",
    "slug": "sign-pdf",
    "name": "Sign PDF (Electronic Signature)",
    "englishName": "Sign PDF (Electronic Signature)",
    "description": "Draw, type, or upload an electronic signature, preview placement on any page, and download your signed PDF.",
    "englishDescription": "Draw, type, or upload an electronic signature, preview placement on any page, and download your signed PDF.",
    "longDescription": "Sign contracts, offer letters, and PDF forms privately in your browser. Draw directly on the interactive signature pad, generate an ink-styled typed signature, or upload a transparent PNG stamp and place it precisely on any page.",
    "englishLongDescription": "Sign contracts, offer letters, and PDF forms privately in your browser. Draw directly on the interactive signature pad, generate an ink-styled typed signature, or upload a transparent PNG stamp and place it precisely on any page.",
    "category": "media",
    "icon": "PenTool",
    "badge": "Popular",
    "keywords": [
      "sign pdf",
      "electronic signature pdf",
      "e-sign pdf free",
      "draw signature on pdf",
      "fill and sign pdf client side"
    ],
    "features": [
      "Three signature creation modes: Interactive Draw Pad (mouse/touch), Ink-Styled Typed Name, or PNG Stamp Upload",
      "Pick any target page in multi-page PDFs with live visual page rendering",
      "Quick position presets (Bottom Right, Bottom Left, Center) plus Horizontal X, Vertical Y, and Width sliders",
      "100% confidential offline signing — confidential agreements never leave your device"
    ],
    "howToUse": [
      "Draw your signature on the pad, type your name, or upload a transparent PNG signature.",
      "Upload your PDF document to display the live page preview.",
      "Select the target page and adjust X/Y coordinates or quick position presets until the dashed overlay aligns with your signature line.",
      "Click \"Sign & Download PDF\" to embed the signature and save the signed file."
    ],
    "faqs": [
      {
        "q": "Can I sign PDFs directly on a smartphone touchscreen or tablet?",
        "a": "Yes. The drawing canvas uses touch-friendly Pointer Events so signatures feel smooth with a finger, stylus, or mouse."
      },
      {
        "q": "How do I sign a specific page at the end of a long contract?",
        "a": "Use the Page selector input under \"Position & Page\" to switch to the signature page before adjusting placement and exporting."
      },
      {
        "q": "Is my signed contract or personal signature stored on HakaTools servers?",
        "a": "Never. Both the signature image and final PDF embedding run strictly in local browser memory with zero network uploads."
      },
      {
        "q": "Can I upload my own scanned transparent PNG signature instead of drawing?",
        "a": "Yes. Switch to the \"Upload Image\" tab to import an existing PNG or JPG signature scan."
      }
    ]
  }
];

export function getToolBySlug(slug: string): ToolItem | undefined {
  return TOOLS_LIST.find((tool) => tool.slug === slug);
}

export function getToolsByCategory(category: string): ToolItem[] {
  return TOOLS_LIST.filter((tool) => tool.category === category);
}

export function getCategoryInfo(category: string): CategoryInfo | undefined {
  return CATEGORIES.find((cat) => cat.id === category);
}

