export interface BlogSection {
  heading: string;
  headingEn?: string;
  paragraphs: string[];
  paragraphsEn?: string[];
  list?: string[];
  listEn?: string[];
  callout?: {
    title: string;
    titleEn?: string;
    text: string;
    textEn?: string;
    type?: 'info' | 'tip' | 'warning';
  };
}

export interface BlogPost {
  slug: string;
  title: string;
  titleEn: string;
  excerpt: string;
  excerptEn: string;
  category: string;
  categoryEn: string;
  categorySlug: string;
  author: {
    name: string;
    role: string;
    roleEn: string;
  };
  date: string;
  dateEn: string;
  readTime: string;
  readTimeEn: string;
  tags: string[];
  tagsEn: string[];
  relatedTool: {
    name: string;
    nameEn: string;
    slug: string;
    description: string;
    descriptionEn: string;
  };
  content: {
    lead: string;
    leadEn: string;
    sections: BlogSection[];
  };
}

export const BLOG_POSTS: BlogPost[] = [
  {
    "slug": "panduan-menggabungkan-mengecilkan-pdf-aman",
    "title": "Comprehensive Guide to Merging and Compressing PDFs Securely Without Data Leaks",
    "titleEn": "Comprehensive Guide to Merging and Compressing PDFs Securely Without Data Leaks",
    "excerpt": "Practical steps to merge document attachments and compress PDF file sizes for job applications and administrative paperwork without exposing sensitive personal files to remote third-party servers.",
    "excerptEn": "Practical steps to merge document attachments and compress PDF file sizes for job applications and administrative paperwork without exposing sensitive personal files to remote third-party servers.",
    "category": "Documents & PDF",
    "categoryEn": "Documents & PDF",
    "categorySlug": "dokumen",
    "author": {
      "name": "HakaTools Editorial Team",
      "role": "Digital Privacy Specialist",
      "roleEn": "Digital Privacy Specialist"
    },
    "date": "November 28, 2026",
    "dateEn": "November 28, 2026",
    "readTime": "4 min read",
    "readTimeEn": "4 min read",
    "tags": [
      "PDF",
      "File Compression",
      "Data Privacy",
      "Job Applications"
    ],
    "tagsEn": [
      "PDF",
      "File Compression",
      "Data Privacy",
      "Job Applications"
    ],
    "relatedTool": {
      "name": "PDF Merger & Splitter",
      "nameEn": "PDF Merger & Splitter",
      "slug": "pdf-merger",
      "description": "Combine and split PDF pages directly in browser memory with zero remote server uploads.",
      "descriptionEn": "Combine and split PDF pages directly in browser memory with zero remote server uploads."
    },
    "content": {
      "lead": "Almost everyone who has applied for a job or submitted formal administrative paperwork has encountered the strict requirement: \"Upload all documents (ID card, diploma, resume, portfolio) in a single PDF file under 2 MB\". The real challenge is combining these files while shrinking the footprint without risking confidential personal records.",
      "leadEn": "Almost everyone who has applied for a job or submitted formal administrative paperwork has encountered the strict requirement: \"Upload all documents (ID card, diploma, resume, portfolio) in a single PDF file under 2 MB\". The real challenge is combining these files while shrinking the footprint without risking confidential personal records.",
      "sections": [
        {
          "heading": "Why You Shouldn't Upload Sensitive Personal Documents to Random Cloud Converters",
          "headingEn": "Why You Shouldn't Upload Sensitive Personal Documents to Random Cloud Converters",
          "paragraphs": [
            "Many traditional online PDF utilities operate by transferring your confidential files to their remote cloud servers, processing them remotely, and then providing a download link. While acceptable for public files, documents containing national identification numbers, salary slips, or bank statements should never be entrusted to unknown cloud infrastructures.",
            "A significantly safer approach is client-side in-memory processing. Documents are manipulated directly by your local browser engine on your laptop or smartphone using WebAssembly and standard JavaScript APIs, ensuring zero bits of personal data ever leave your hardware."
          ],
          "paragraphsEn": [
            "Many traditional online PDF utilities operate by transferring your confidential files to their remote cloud servers, processing them remotely, and then providing a download link. While acceptable for public files, documents containing national identification numbers, salary slips, or bank statements should never be entrusted to unknown cloud infrastructures.",
            "A significantly safer approach is client-side in-memory processing. Documents are manipulated directly by your local browser engine on your laptop or smartphone using WebAssembly and standard JavaScript APIs, ensuring zero bits of personal data ever leave your hardware."
          ],
          "callout": {
            "title": "Document Security Tip",
            "titleEn": "Document Security Tip",
            "text": "Always test whether your online tool still functions if you disconnect your internet right after loading the page. If it continues working smoothly, all operations are truly 100% client-side.",
            "textEn": "Always test whether your online tool still functions if you disconnect your internet right after loading the page. If it continues working smoothly, all operations are truly 100% client-side.",
            "type": "tip"
          }
        },
        {
          "heading": "Best Practices for Merging Paperwork into an Orderly Single PDF",
          "headingEn": "Best Practices for Merging Paperwork into an Orderly Single PDF",
          "paragraphs": [
            "Before merging your files, ensure the sequence follows professional hiring and administrative expectations:"
          ],
          "paragraphsEn": [
            "Before merging your files, ensure the sequence follows professional hiring and administrative expectations:"
          ],
          "list": [
            "Page 1: Formal Cover Letter",
            "Page 2-3: Comprehensive Curriculum Vitae (CV / Resume)",
            "Page 4: Certified Degree & Academic Transcripts",
            "Page 5: Professional Certifications or Portfolio Highlights",
            "Page 6: Identification Credentials (if explicitly requested)"
          ],
          "listEn": [
            "Page 1: Formal Cover Letter",
            "Page 2-3: Comprehensive Curriculum Vitae (CV / Resume)",
            "Page 4: Certified Degree & Academic Transcripts",
            "Page 5: Professional Certifications or Portfolio Highlights",
            "Page 6: Identification Credentials (if explicitly requested)"
          ]
        },
        {
          "heading": "Techniques to Shrink File Size Without Compromising Legibility",
          "headingEn": "Techniques to Shrink File Size Without Compromising Legibility",
          "paragraphs": [
            "PDF files usually inflate because of raw uncompressed scanner outputs (such as 300 DPI scans weighing 5-8 MB per page). The most effective way to optimize them is downscaling images to 150 DPI before embedding them into the PDF.",
            "At 150 DPI, textual details on ID cards or diplomas remain crisp and fully legible on both screens and prints, yet total file weight drops by 70% to 80%. Running a quick image compression pass prior to merging saves valuable megabytes."
          ],
          "paragraphsEn": [
            "PDF files usually inflate because of raw uncompressed scanner outputs (such as 300 DPI scans weighing 5-8 MB per page). The most effective way to optimize them is downscaling images to 150 DPI before embedding them into the PDF.",
            "At 150 DPI, textual details on ID cards or diplomas remain crisp and fully legible on both screens and prints, yet total file weight drops by 70% to 80%. Running a quick image compression pass prior to merging saves valuable megabytes."
          ]
        },
        {
          "heading": "Summary",
          "headingEn": "Summary",
          "paragraphs": [
            "Preparing clean, compliant, and lightweight PDF files without risking sensitive records is simple with the right workflow. Avoid sending confidential files to opaque cloud platforms, and always inspect the final merged document before submitting."
          ],
          "paragraphsEn": [
            "Preparing clean, compliant, and lightweight PDF files without risking sensitive records is simple with the right workflow. Avoid sending confidential files to opaque cloud platforms, and always inspect the final merged document before submitting."
          ]
        }
      ]
    }
  },
  {
    "slug": "cara-membuat-qris-dinamis-nominal-otomatis",
    "title": "Understanding Dynamic QRIS: How to Lock Automatic Amounts for Business Payments",
    "titleEn": "Understanding Dynamic QRIS: How to Lock Automatic Amounts for Business Payments",
    "excerpt": "Learn the difference between static and dynamic QRIS, and how merchants, freelancers, and small businesses can generate amount-locked QR codes to prevent customer payment errors.",
    "excerptEn": "Learn the difference between static and dynamic QRIS, and how merchants, freelancers, and small businesses can generate amount-locked QR codes to prevent customer payment errors.",
    "category": "Digital Finance",
    "categoryEn": "Digital Finance",
    "categorySlug": "keuangan",
    "author": {
      "name": "HakaTools Editorial Team",
      "role": "Digital Payments Research",
      "roleEn": "Digital Payments Research"
    },
    "date": "November 26, 2026",
    "dateEn": "November 26, 2026",
    "readTime": "5 min read",
    "readTimeEn": "5 min read",
    "tags": [
      "QRIS",
      "SMBs",
      "Digital Payments",
      "Fintech"
    ],
    "tagsEn": [
      "QRIS",
      "SMBs",
      "Digital Payments",
      "Fintech"
    ],
    "relatedTool": {
      "name": "Dynamic QRIS Generator",
      "nameEn": "Dynamic QRIS Generator",
      "slug": "qris-generator",
      "description": "Transform static merchant QRIS into validated dynamic amount-locked QR codes instantly.",
      "descriptionEn": "Transform static merchant QRIS into validated dynamic amount-locked QR codes instantly."
    },
    "content": {
      "lead": "For merchants, freelancers, and online sellers in Indonesia, QRIS (Quick Response Code Indonesian Standard) is the backbone of daily retail. Yet a persistent pain point remains: buyers manually typing incorrect figures, missing zeros, or entering inaccurate transfer totals.",
      "leadEn": "For merchants, freelancers, and online sellers in Indonesia, QRIS (Quick Response Code Indonesian Standard) is the backbone of daily retail. Yet a persistent pain point remains: buyers manually typing incorrect figures, missing zeros, or entering inaccurate transfer totals.",
      "sections": [
        {
          "heading": "Core Differences Between Static and Dynamic QRIS",
          "headingEn": "Core Differences Between Static and Dynamic QRIS",
          "paragraphs": [
            "Static QRIS refers to standard merchant placards printed on store counters. Customers must scan the code and manually type the transaction amount on their phones. While convenient to deploy, it remains prone to typos, especially during rush hours.",
            "Dynamic QRIS embeds the exact transaction amount and optional service fees directly into the standardized EMVCo payload. When scanned via any banking app or e-wallet, the exact total pops up immediately with no manual input required."
          ],
          "paragraphsEn": [
            "Static QRIS refers to standard merchant placards printed on store counters. Customers must scan the code and manually type the transaction amount on their phones. While convenient to deploy, it remains prone to typos, especially during rush hours.",
            "Dynamic QRIS embeds the exact transaction amount and optional service fees directly into the standardized EMVCo payload. When scanned via any banking app or e-wallet, the exact total pops up immediately with no manual input required."
          ]
        },
        {
          "heading": "EMVCo Standard Architecture on Tag 54",
          "headingEn": "EMVCo Standard Architecture on Tag 54",
          "paragraphs": [
            "Technically, Indonesian QRIS conforms to the international EMVCo QR Code Specification for Payment Systems. Behind the matrix barcode lies a standardized structured string formatted as TLV (Tag-Length-Value) blocks.",
            "Transaction amounts are represented in Tag \"54\" containing the string length and the exact numerical amount. Whenever this value is appended or updated, the final checksum in Tag \"63\" (CRC-16 CCITT) must be recalculated so that banking apps accept the payload without errors."
          ],
          "paragraphsEn": [
            "Technically, Indonesian QRIS conforms to the international EMVCo QR Code Specification for Payment Systems. Behind the matrix barcode lies a standardized structured string formatted as TLV (Tag-Length-Value) blocks.",
            "Transaction amounts are represented in Tag \"54\" containing the string length and the exact numerical amount. Whenever this value is appended or updated, the final checksum in Tag \"63\" (CRC-16 CCITT) must be recalculated so that banking apps accept the payload without errors."
          ],
          "callout": {
            "title": "Regulatory & Compliance Note",
            "titleEn": "Regulatory & Compliance Note",
            "text": "Appending dynamic transaction amounts to an existing merchant payload is fully compliant with EMVCo specifications, provided merchant identity fields (NMID, merchant name, and acquirer IDs) remain authentic.",
            "textEn": "Appending dynamic transaction amounts to an existing merchant payload is fully compliant with EMVCo specifications, provided merchant identity fields (NMID, merchant name, and acquirer IDs) remain authentic.",
            "type": "info"
          }
        },
        {
          "heading": "Advantages for E-Commerce Invoicing & Point of Sale",
          "headingEn": "Advantages for E-Commerce Invoicing & Point of Sale",
          "paragraphs": [
            "Integrating amount-locked QRIS into electronic receipts and messaging invoices provides tangible operational advantages:"
          ],
          "paragraphsEn": [
            "Integrating amount-locked QRIS into electronic receipts and messaging invoices provides tangible operational advantages:"
          ],
          "list": [
            "Eliminates billing discrepancies and customer payment typos completely.",
            "Accelerates daily financial reconciliation across bank statements.",
            "Delivers a polished, professional checkout experience on PDF invoices.",
            "Improves buyer satisfaction: scan once, confirm PIN, and done."
          ],
          "listEn": [
            "Eliminates billing discrepancies and customer payment typos completely.",
            "Accelerates daily financial reconciliation across bank statements.",
            "Delivers a polished, professional checkout experience on PDF invoices.",
            "Improves buyer satisfaction: scan once, confirm PIN, and done."
          ]
        },
        {
          "heading": "Conclusion",
          "headingEn": "Conclusion",
          "paragraphs": [
            "For anyone managing recurring digital receivables, generating dynamic QRIS codes with predetermined billing figures eliminates friction and saves valuable daily reconciliation effort."
          ],
          "paragraphsEn": [
            "For anyone managing recurring digital receivables, generating dynamic QRIS codes with predetermined billing figures eliminates friction and saves valuable daily reconciliation effort."
          ]
        }
      ]
    }
  },
  {
    "slug": "kenapa-gambar-webp-lebih-cepat-dibanding-jpg-png",
    "title": "Why WebP Outperforms Traditional JPG and PNG Formats for Web Performance",
    "titleEn": "Why WebP Outperforms Traditional JPG and PNG Formats for Web Performance",
    "excerpt": "Learn how Google's WebP image format cuts bandwidth consumption by up to 30%, enhances Core Web Vitals scores, and when you still need transparent PNGs.",
    "excerptEn": "Learn how Google's WebP image format cuts bandwidth consumption by up to 30%, enhances Core Web Vitals scores, and when you still need transparent PNGs.",
    "category": "Web Optimization",
    "categoryEn": "Web Optimization",
    "categorySlug": "web-dev",
    "author": {
      "name": "HakaTools Editorial Team",
      "role": "Web Performance & SEO",
      "roleEn": "Web Performance & SEO"
    },
    "date": "November 24, 2026",
    "dateEn": "November 24, 2026",
    "readTime": "4 min read",
    "readTimeEn": "4 min read",
    "tags": [
      "WebP",
      "SEO",
      "Web Speed",
      "Graphic Design"
    ],
    "tagsEn": [
      "WebP",
      "SEO",
      "Web Speed",
      "Graphic Design"
    ],
    "relatedTool": {
      "name": "WebP Converter",
      "nameEn": "WebP Converter",
      "slug": "webp-converter",
      "description": "Batch convert bulky JPG and PNG files into lightweight WebP images instantly.",
      "descriptionEn": "Batch convert bulky JPG and PNG files into lightweight WebP images instantly."
    },
    "content": {
      "lead": "Images account for the largest share of page weight on the modern web. Neglecting image optimization directly slows page loads, frustrating visitors and dragging down rankings on Google Search.",
      "leadEn": "Images account for the largest share of page weight on the modern web. Neglecting image optimization directly slows page loads, frustrating visitors and dragging down rankings on Google Search.",
      "sections": [
        {
          "heading": "What Exactly is the WebP Format?",
          "headingEn": "What Exactly is the WebP Format?",
          "paragraphs": [
            "WebP is a modern raster graphic container created by Google designed to replace legacy JPEG, PNG, and GIF formats on the web. It supports both lossy compression (like JPEG) and lossless compression (like PNG), complete with full alpha channel transparency and animation.",
            "According to official Chromium empirical studies, lossless WebP files are on average 26% lighter than equivalent PNGs, while lossy WebP files are 25% to 34% smaller than comparable JPEGs at identical perceived visual quality (SSIM index)."
          ],
          "paragraphsEn": [
            "WebP is a modern raster graphic container created by Google designed to replace legacy JPEG, PNG, and GIF formats on the web. It supports both lossy compression (like JPEG) and lossless compression (like PNG), complete with full alpha channel transparency and animation.",
            "According to official Chromium empirical studies, lossless WebP files are on average 26% lighter than equivalent PNGs, while lossy WebP files are 25% to 34% smaller than comparable JPEGs at identical perceived visual quality (SSIM index)."
          ]
        },
        {
          "heading": "Direct Impact on Google Core Web Vitals",
          "headingEn": "Direct Impact on Google Core Web Vitals",
          "paragraphs": [
            "Google incorporates Core Web Vitals into its search ranking algorithm, with Largest Contentful Paint (LCP) measuring how quickly the hero element on screen completes rendering.",
            "A 1.8 MB hero banner in uncompressed JPEG format can take 2 to 4 seconds to download over typical mobile connections. Converting that image to WebP at quality level 82 usually slashes the weight down to 240 KB with zero discernible degradation to the human eye."
          ],
          "paragraphsEn": [
            "Google incorporates Core Web Vitals into its search ranking algorithm, with Largest Contentful Paint (LCP) measuring how quickly the hero element on screen completes rendering.",
            "A 1.8 MB hero banner in uncompressed JPEG format can take 2 to 4 seconds to download over typical mobile connections. Converting that image to WebP at quality level 82 usually slashes the weight down to 240 KB with zero discernible degradation to the human eye."
          ],
          "callout": {
            "title": "When Should You Still Keep PNG?",
            "titleEn": "When Should You Still Keep PNG?",
            "text": "Keep raw PNGs for layered master source files or software screenshots with ultra-sharp hairline annotations. For public production websites, WebP is the superior default.",
            "textEn": "Keep raw PNGs for layered master source files or software screenshots with ultra-sharp hairline annotations. For public production websites, WebP is the superior default.",
            "type": "info"
          }
        },
        {
          "heading": "Browser Compatibility Standards in 2026",
          "headingEn": "Browser Compatibility Standards in 2026",
          "paragraphs": [
            "Years ago developers hesitated to adopt WebP out of concern for older Safari releases. Today, global browser support for WebP stands comfortably above 97%, seamlessly supported across Chrome, Firefox, Safari iOS/macOS, Edge, and mobile browsers worldwide."
          ],
          "paragraphsEn": [
            "Years ago developers hesitated to adopt WebP out of concern for older Safari releases. Today, global browser support for WebP stands comfortably above 97%, seamlessly supported across Chrome, Firefox, Safari iOS/macOS, Edge, and mobile browsers worldwide."
          ]
        },
        {
          "heading": "Conclusion",
          "headingEn": "Conclusion",
          "paragraphs": [
            "Batch converting banners, article thumbnails, and e-commerce catalogs to WebP is one of the highest-ROI, lowest-effort optimizations available to webmasters today."
          ],
          "paragraphsEn": [
            "Batch converting banners, article thumbnails, and e-commerce catalogs to WebP is one of the highest-ROI, lowest-effort optimizations available to webmasters today."
          ]
        }
      ]
    }
  },
  {
    "slug": "memahami-format-dan-sintaks-cron-job",
    "title": "A Practical Guide to Reading and Writing Cron Job Expressions for Beginners",
    "titleEn": "A Practical Guide to Reading and Writing Cron Job Expressions for Beginners",
    "excerpt": "Demystify crontab asterisks and numbers. Here is a straightforward breakdown of the 5-field Linux cron syntax for automated backups and recurring server tasks.",
    "excerptEn": "Demystify crontab asterisks and numbers. Here is a straightforward breakdown of the 5-field Linux cron syntax for automated backups and recurring server tasks.",
    "category": "Dev & Server",
    "categoryEn": "Dev & Server",
    "categorySlug": "dev",
    "author": {
      "name": "HakaTools Editorial Team",
      "role": "DevOps & Backend",
      "roleEn": "DevOps & Backend"
    },
    "date": "November 21, 2026",
    "dateEn": "November 21, 2026",
    "readTime": "4 min read",
    "readTimeEn": "4 min read",
    "tags": [
      "Cron Job",
      "Linux",
      "DevOps",
      "Automation"
    ],
    "tagsEn": [
      "Cron Job",
      "Linux",
      "DevOps",
      "Automation"
    ],
    "relatedTool": {
      "name": "Cron Expression Builder",
      "nameEn": "Cron Expression Builder",
      "slug": "cron-builder",
      "description": "Design and translate complex Linux cron schedules into human-readable text visually.",
      "descriptionEn": "Design and translate complex Linux cron schedules into human-readable text visually."
    },
    "content": {
      "lead": "For system administrators, web developers, and server managers, cron jobs are silent workhorses running vital recurring tasks in the background: dispatching newsletters, purging expired cache, and backing up databases at midnight.",
      "leadEn": "For system administrators, web developers, and server managers, cron jobs are silent workhorses running vital recurring tasks in the background: dispatching newsletters, purging expired cache, and backing up databases at midnight.",
      "sections": [
        {
          "heading": "The Standard 5-Field Crontab Anatomy",
          "headingEn": "The Standard 5-Field Crontab Anatomy",
          "paragraphs": [
            "Standard cron expressions consist of five space-separated fields representing specific time increments from left to right:"
          ],
          "paragraphsEn": [
            "Standard cron expressions consist of five space-separated fields representing specific time increments from left to right:"
          ],
          "list": [
            "Field 1: Minute (0 - 59)",
            "Field 2: Hour (0 - 23 in 24-hour format)",
            "Field 3: Day of the Month (1 - 31)",
            "Field 4: Month of the Year (1 - 12 or JAN - DEC)",
            "Field 5: Day of the Week (0 - 6, where 0 represents Sunday)"
          ],
          "listEn": [
            "Field 1: Minute (0 - 59)",
            "Field 2: Hour (0 - 23 in 24-hour format)",
            "Field 3: Day of the Month (1 - 31)",
            "Field 4: Month of the Year (1 - 12 or JAN - DEC)",
            "Field 5: Day of the Week (0 - 6, where 0 represents Sunday)"
          ]
        },
        {
          "heading": "Mastering Essential Special Operators",
          "headingEn": "Mastering Essential Special Operators",
          "paragraphs": [
            "Beyond exact integers, cron supports wildcard operators to express complex recurrence intervals:"
          ],
          "paragraphsEn": [
            "Beyond exact integers, cron supports wildcard operators to express complex recurrence intervals:"
          ],
          "list": [
            "* (Asterisk): Denotes \"every value\". An asterisk in the minute field means every single minute.",
            "/ (Step): Designates step intervals. For instance, */15 in minutes means every 15 minutes.",
            ", (Comma): Specifies discrete values. For example, 1,15 in the date field fires on the 1st and 15th.",
            "- (Range): Specifies an inclusive consecutive range. For example, 1-5 in weekday denotes Monday to Friday."
          ],
          "listEn": [
            "* (Asterisk): Denotes \"every value\". An asterisk in the minute field means every single minute.",
            "/ (Step): Designates step intervals. For instance, */15 in minutes means every 15 minutes.",
            ", (Comma): Specifies discrete values. For example, 1,15 in the date field fires on the 1st and 15th.",
            "- (Range): Specifies an inclusive consecutive range. For example, 1-5 in weekday denotes Monday to Friday."
          ],
          "callout": {
            "title": "Beware of Server Timezone Mismatches",
            "titleEn": "Beware of Server Timezone Mismatches",
            "text": "Many scheduled jobs fail to run on intended hours not due to syntax bugs, but because the hosting server defaults to UTC while the schedule was planned against local time. Always check \"date\" in your terminal.",
            "textEn": "Many scheduled jobs fail to run on intended hours not due to syntax bugs, but because the hosting server defaults to UTC while the schedule was planned against local time. Always check \"date\" in your terminal.",
            "type": "warning"
          }
        },
        {
          "heading": "Common Real-World Schedule Recipes",
          "headingEn": "Common Real-World Schedule Recipes",
          "paragraphs": [
            "Here are standard expressions widely deployed in real-world infrastructure:"
          ],
          "paragraphsEn": [
            "Here are standard expressions widely deployed in real-world infrastructure:"
          ],
          "list": [
            "0 0 * * * = Fires exactly at midnight every day (ideal for daily batch reconciliation).",
            "0 2 * * 0 = Fires every Sunday at 02:00 AM (standard for weekly backup rotations).",
            "*/30 * * * * = Runs every 30 minutes throughout the day.",
            "0 9 * * 1-5 = Runs at 09:00 AM on weekdays (Monday through Friday)."
          ],
          "listEn": [
            "0 0 * * * = Fires exactly at midnight every day (ideal for daily batch reconciliation).",
            "0 2 * * 0 = Fires every Sunday at 02:00 AM (standard for weekly backup rotations).",
            "*/30 * * * * = Runs every 30 minutes throughout the day.",
            "0 9 * * 1-5 = Runs at 09:00 AM on weekdays (Monday through Friday)."
          ]
        },
        {
          "heading": "Conclusion",
          "headingEn": "Conclusion",
          "paragraphs": [
            "While crontab syntax may initially appear cryptic, remembering the five-position progression makes it second nature. Using a visual builder eliminates human miscalculations."
          ],
          "paragraphsEn": [
            "While crontab syntax may initially appear cryptic, remembering the five-position progression makes it second nature. Using a visual builder eliminates human miscalculations."
          ]
        }
      ]
    }
  },
  {
    "slug": "alasan-jangan-pakai-satu-password-sama",
    "title": "Why Reusing the Same Password Across Multiple Accounts Puts You at Extreme Risk",
    "titleEn": "Why Reusing the Same Password Across Multiple Accounts Puts You at Extreme Risk",
    "excerpt": "Learn how Credential Stuffing attacks operate and why a minor security breach on an obscure website can unlock your primary email, shopping, and financial accounts.",
    "excerptEn": "Learn how Credential Stuffing attacks operate and why a minor security breach on an obscure website can unlock your primary email, shopping, and financial accounts.",
    "category": "Digital Security",
    "categoryEn": "Digital Security",
    "categorySlug": "keamanan",
    "author": {
      "name": "HakaTools Editorial Team",
      "role": "Cybersecurity Education",
      "roleEn": "Cybersecurity Education"
    },
    "date": "November 19, 2026",
    "dateEn": "November 19, 2026",
    "readTime": "5 min read",
    "readTimeEn": "5 min read",
    "tags": [
      "Account Security",
      "Passwords",
      "Cybersecurity",
      "Privacy"
    ],
    "tagsEn": [
      "Account Security",
      "Passwords",
      "Cybersecurity",
      "Privacy"
    ],
    "relatedTool": {
      "name": "Random Password Generator",
      "nameEn": "Random Password Generator",
      "slug": "password-generator",
      "description": "Generate strong cryptographically random passwords with customizable symbols and digits.",
      "descriptionEn": "Generate strong cryptographically random passwords with customizable symbols and digits."
    },
    "content": {
      "lead": "Remembering dozens of distinct login credentials is undeniably exhausting. The temptation to pick a single reliable password and reuse it across email, social media, shopping sites, and streaming services is widespread—yet it remains the single greatest vulnerability exploited by attackers.",
      "leadEn": "Remembering dozens of distinct login credentials is undeniably exhausting. The temptation to pick a single reliable password and reuse it across email, social media, shopping sites, and streaming services is widespread—yet it remains the single greatest vulnerability exploited by attackers.",
      "sections": [
        {
          "heading": "How Data Breaches Work: The Credential Stuffing Threat",
          "headingEn": "How Data Breaches Work: The Credential Stuffing Threat",
          "paragraphs": [
            "Users frequently assume their accounts are only endangered if tech giants like Google or Apple suffer a compromise. In reality, malicious actors routinely target small community forums, regional e-commerce stores, or hobbyist platforms with outdated databases.",
            "When such a secondary site is breached, attackers harvest your email and password combination. Using automated botnets, they immediately attempt those credentials across hundreds of high-value services within seconds—a method known as Credential Stuffing."
          ],
          "paragraphsEn": [
            "Users frequently assume their accounts are only endangered if tech giants like Google or Apple suffer a compromise. In reality, malicious actors routinely target small community forums, regional e-commerce stores, or hobbyist platforms with outdated databases.",
            "When such a secondary site is breached, attackers harvest your email and password combination. Using automated botnets, they immediately attempt those credentials across hundreds of high-value services within seconds—a method known as Credential Stuffing."
          ]
        },
        {
          "heading": "Attributes of a Brute-Force Resistant Password",
          "headingEn": "Attributes of a Brute-Force Resistant Password",
          "paragraphs": [
            "Modern cloud GPUs can hash hundreds of billions of password candidates per second, cracking short alphanumeric strings almost instantly via automated dictionary attacks."
          ],
          "paragraphsEn": [
            "Modern cloud GPUs can hash hundreds of billions of password candidates per second, cracking short alphanumeric strings almost instantly via automated dictionary attacks."
          ],
          "list": [
            "Length of at least 14 to 16 characters: Length exponentially boosts mathematical entropy far more than complex 8-character passwords.",
            "Diverse 4-element set: Uppercase (A-Z), lowercase (a-z), numerals (0-9), and punctuation symbols.",
            "Zero personal information: Avoid birthdates, pet names, street addresses, or sequential numerals."
          ],
          "listEn": [
            "Length of at least 14 to 16 characters: Length exponentially boosts mathematical entropy far more than complex 8-character passwords.",
            "Diverse 4-element set: Uppercase (A-Z), lowercase (a-z), numerals (0-9), and punctuation symbols.",
            "Zero personal information: Avoid birthdates, pet names, street addresses, or sequential numerals."
          ],
          "callout": {
            "title": "Adopt a Dedicated Password Manager",
            "titleEn": "Adopt a Dedicated Password Manager",
            "text": "Do not attempt to memorize dozens of random hashes. Rely on your browser's built-in keychain or reputable encrypted managers like Bitwarden or 1Password.",
            "textEn": "Do not attempt to memorize dozens of random hashes. Rely on your browser's built-in keychain or reputable encrypted managers like Bitwarden or 1Password.",
            "type": "tip"
          }
        },
        {
          "heading": "Secondary Defense: Always Turn on 2FA",
          "headingEn": "Secondary Defense: Always Turn on 2FA",
          "paragraphs": [
            "Even if your master credential surfaces in a third-party breach, Two-Factor Authentication (2FA) stops unauthorized takeovers. Whenever possible, choose time-based authenticator apps (Google or Microsoft Authenticator) over SMS to prevent SIM-swapping vulnerabilities."
          ],
          "paragraphsEn": [
            "Even if your master credential surfaces in a third-party breach, Two-Factor Authentication (2FA) stops unauthorized takeovers. Whenever possible, choose time-based authenticator apps (Google or Microsoft Authenticator) over SMS to prevent SIM-swapping vulnerabilities."
          ]
        },
        {
          "heading": "Conclusion",
          "headingEn": "Conclusion",
          "paragraphs": [
            "Practical digital hygiene is not about paranoia; it is about eliminating single points of failure. Start by securing your primary email inbox with a unique high-entropy password today."
          ],
          "paragraphsEn": [
            "Practical digital hygiene is not about paranoia; it is about eliminating single points of failure. Start by securing your primary email inbox with a unique high-entropy password today."
          ]
        }
      ]
    }
  },
  {
    "slug": "how-to-pass-ats-with-a-single-column-resume",
    "title": "How to Pass Applicant Tracking Systems (ATS) With a Clean Single-Column Resume",
    "titleEn": "How to Pass Applicant Tracking Systems (ATS) With a Clean Single-Column Resume",
    "excerpt": "Learn why graphic multi-column CVs get rejected by automated hiring software and how clean single-column vector PDF formatting dramatically improves recruiter visibility.",
    "excerptEn": "Learn why graphic multi-column CVs get rejected by automated hiring software and how clean single-column vector PDF formatting dramatically improves recruiter visibility.",
    "category": "Career & Productivity",
    "categoryEn": "Career & Productivity",
    "categorySlug": "career",
    "author": {
      "name": "HakaTools Editorial Team",
      "role": "Career Workflow Specialist",
      "roleEn": "Career Workflow Specialist"
    },
    "date": "December 2, 2026",
    "dateEn": "December 2, 2026",
    "readTime": "5 min read",
    "readTimeEn": "5 min read",
    "tags": ["ATS Resume", "CV Formatting", "Job Search", "PDF Export"],
    "tagsEn": ["ATS Resume", "CV Formatting", "Job Search", "PDF Export"],
    "relatedTool": {
      "name": "ATS-Friendly Resume & CV Builder",
      "nameEn": "ATS-Friendly Resume & CV Builder",
      "slug": "resume-builder",
      "description": "Build a clean, single-column ATS-compliant resume with selectable vector PDF export directly in your browser.",
      "descriptionEn": "Build a clean, single-column ATS-compliant resume with selectable vector PDF export directly in your browser."
    },
    "content": {
      "lead": "Over 90% of mid-to-large employers rely on Applicant Tracking Systems (ATS) such as Workday, Greenhouse, Lever, or Taleo to parse resumes before a human recruiter ever reviews them. Yet qualified candidates routinely get filtered out simply because their PDF layout confuses text extractors.",
      "leadEn": "Over 90% of mid-to-large employers rely on Applicant Tracking Systems (ATS) such as Workday, Greenhouse, Lever, or Taleo to parse resumes before a human recruiter ever reviews them. Yet qualified candidates routinely get filtered out simply because their PDF layout confuses text extractors.",
      "sections": [
        {
          "heading": "Why Fancy Two-Column Templates Fail ATS Parsers",
          "headingEn": "Why Fancy Two-Column Templates Fail ATS Parsers",
          "paragraphs": [
            "Design tools frequently wrap sidebars, skill progress bars, and icons inside floating vector layers or flattened canvas images. When an ATS reads PDF coordinates left-to-right, top-to-bottom, lines from your left sidebar often merge directly into sentences from your work history.",
            "Even worse, star ratings or percentage bars next to skill names carry zero machine-readable meaning. Instead of registering 'TypeScript: 5 Years', the parser captures fragmented characters."
          ],
          "paragraphsEn": [
            "Design tools frequently wrap sidebars, skill progress bars, and icons inside floating vector layers or flattened canvas images. When an ATS reads PDF coordinates left-to-right, top-to-bottom, lines from your left sidebar often merge directly into sentences from your work history.",
            "Even worse, star ratings or percentage bars next to skill names carry zero machine-readable meaning. Instead of registering 'TypeScript: 5 Years', the parser captures fragmented characters."
          ]
        },
        {
          "heading": "Four Non-Negotiable Rules for ATS Compatibility",
          "headingEn": "Four Non-Negotiable Rules for ATS Compatibility",
          "paragraphs": [
            "Keeping your layout strictly structured guarantees both software parsers and busy hiring managers can scan your qualifications in seconds."
          ],
          "paragraphsEn": [
            "Keeping your layout strictly structured guarantees both software parsers and busy hiring managers can scan your qualifications in seconds."
          ],
          "list": [
            "Use a linear single-column structure from top to bottom without floating text boxes.",
            "Stick to predictable section headings: Professional Summary, Work Experience, Projects, Education, Skills, and Certifications.",
            "Export as a true selectable text PDF (A4 or US Letter), never a rasterized JPEG-inside-PDF.",
            "Lead every bullet point with measurable outcomes (e.g., 'Reduced API latency by 45%' rather than vague duties)."
          ],
          "listEn": [
            "Use a linear single-column structure from top to bottom without floating text boxes.",
            "Stick to predictable section headings: Professional Summary, Work Experience, Projects, Education, Skills, and Certifications.",
            "Export as a true selectable text PDF (A4 or US Letter), never a rasterized JPEG-inside-PDF.",
            "Lead every bullet point with measurable outcomes (e.g., 'Reduced API latency by 45%' rather than vague duties)."
          ],
          "callout": {
            "title": "Quick 10-Second Verification Test",
            "titleEn": "Quick 10-Second Verification Test",
            "text": "Open your finished PDF, press Ctrl+A / Cmd+A, and paste the text into a plain text editor. If the reading order looks logical from header to skills, ATS parsers will read it cleanly too.",
            "textEn": "Open your finished PDF, press Ctrl+A / Cmd+A, and paste the text into a plain text editor. If the reading order looks logical from header to skills, ATS parsers will read it cleanly too.",
            "type": "tip"
          }
        },
        {
          "heading": "Protecting Your Privacy While Building Your CV",
          "headingEn": "Protecting Your Privacy While Building Your CV",
          "paragraphs": [
            "Your resume contains sensitive personally identifiable information—phone number, home city, email, employment timeline, and education history. Using a client-side builder keeps drafts stored strictly in your browser without creating remote cloud profiles."
          ],
          "paragraphsEn": [
            "Your resume contains sensitive personally identifiable information—phone number, home city, email, employment timeline, and education history. Using a client-side builder keeps drafts stored strictly in your browser without creating remote cloud profiles."
          ]
        }
      ]
    }
  },
  {
    "slug": "freelance-invoicing-checklist-faster-payments",
    "title": "The Freelancer Invoicing Checklist: How Clear Billing Gets You Paid Faster",
    "titleEn": "The Freelancer Invoicing Checklist: How Clear Billing Gets You Paid Faster",
    "excerpt": "Avoid delayed client payouts caused by missing tax lines, unclear due dates, or vague item descriptions. Follow this practical billing structure for freelance projects.",
    "excerptEn": "Avoid delayed client payouts caused by missing tax lines, unclear due dates, or vague item descriptions. Follow this practical billing structure for freelance projects.",
    "category": "Business & Finance",
    "categoryEn": "Business & Finance",
    "categorySlug": "business",
    "author": {
      "name": "HakaTools Editorial Team",
      "role": "Operations & Billing Analyst",
      "roleEn": "Operations & Billing Analyst"
    },
    "date": "December 2, 2026",
    "dateEn": "December 2, 2026",
    "readTime": "4 min read",
    "readTimeEn": "4 min read",
    "tags": ["Freelancing", "Invoicing", "Small Business", "PDF Billing"],
    "tagsEn": ["Freelancing", "Invoicing", "Small Business", "PDF Billing"],
    "relatedTool": {
      "name": "Free Invoice & Receipt Maker",
      "nameEn": "Free Invoice & Receipt Maker",
      "slug": "invoice-generator",
      "description": "Create clean professional invoices and download watermark-free PDF or JPG copies directly in your browser.",
      "descriptionEn": "Create clean professional invoices and download watermark-free PDF or JPG copies directly in your browser."
    },
    "content": {
      "lead": "Nothing stalls freelance cash flow faster than an invoice bouncing back from a client's accounts payable team because a field was missing. A clear, standardized invoice reduces back-and-forth emails and speeds up approval.",
      "leadEn": "Nothing stalls freelance cash flow faster than an invoice bouncing back from a client's accounts payable team because a field was missing. A clear, standardized invoice reduces back-and-forth emails and speeds up approval.",
      "sections": [
        {
          "heading": "Essential Elements Every Client Accounting Team Checks",
          "headingEn": "Essential Elements Every Client Accounting Team Checks",
          "paragraphs": [
            "Corporate finance departments process dozens of vendor bills weekly. Including standardized metadata right at the top ensures your document enters the payout queue on the first pass."
          ],
          "paragraphsEn": [
            "Corporate finance departments process dozens of vendor bills weekly. Including standardized metadata right at the top ensures your document enters the payout queue on the first pass."
          ],
          "list": [
            "Unique sequential invoice number (e.g., INV-2026-014) for clean audit reconciliation.",
            "Explicit Issue Date and Due Date (such as Net-7 or Net-14) instead of 'Due upon receipt'.",
            "Itemized deliverables with quantities and unit rates rather than a single lump-sum label.",
            "Explicit tax rate, approved discounts, currency symbol, and exact payment instructions."
          ],
          "listEn": [
            "Unique sequential invoice number (e.g., INV-2026-014) for clean audit reconciliation.",
            "Explicit Issue Date and Due Date (such as Net-7 or Net-14) instead of 'Due upon receipt'.",
            "Itemized deliverables with quantities and unit rates rather than a single lump-sum label.",
            "Explicit tax rate, approved discounts, currency symbol, and exact payment instructions."
          ]
        },
        {
          "heading": "When to Send PDF vs JPG Invoices",
          "headingEn": "When to Send PDF vs JPG Invoices",
          "paragraphs": [
            "Always attach a crisp PDF for email threads and corporate bookkeeping systems so line items stay searchable. When confirming quick milestone payments via messaging apps like WhatsApp or Slack, sending a lightweight JPG preview lets clients inspect totals immediately on mobile screens."
          ],
          "paragraphsEn": [
            "Always attach a crisp PDF for email threads and corporate bookkeeping systems so line items stay searchable. When confirming quick milestone payments via messaging apps like WhatsApp or Slack, sending a lightweight JPG preview lets clients inspect totals immediately on mobile screens."
          ],
          "callout": {
            "title": "Keep Client Data Off Cloud SaaS",
            "titleEn": "Keep Client Data Off Cloud SaaS",
            "text": "Generating invoices locally in your browser ensures sensitive banking account numbers, client addresses, and project rates are never stored on third-party accounting servers.",
            "textEn": "Generating invoices locally in your browser ensures sensitive banking account numbers, client addresses, and project rates are never stored on third-party accounting servers.",
            "type": "info"
          }
        }
      ]
    }
  },
  {
    "slug": "json-to-csv-data-workflows-for-analysts",
    "title": "JSON vs CSV: Practical Data Conversion Workflows for Developers and Analysts",
    "titleEn": "JSON vs CSV: Practical Data Conversion Workflows for Developers and Analysts",
    "excerpt": "Learn when to keep hierarchical JSON API payloads and how to flatten structured records into clean CSV spreadsheets without leaking proprietary datasets.",
    "excerptEn": "Learn when to keep hierarchical JSON API payloads and how to flatten structured records into clean CSV spreadsheets without leaking proprietary datasets.",
    "category": "Web Development",
    "categoryEn": "Web Development",
    "categorySlug": "dev",
    "author": {
      "name": "HakaTools Editorial Team",
      "role": "Data Systems Engineer",
      "roleEn": "Data Systems Engineer"
    },
    "date": "December 2, 2026",
    "dateEn": "December 2, 2026",
    "readTime": "4 min read",
    "readTimeEn": "4 min read",
    "tags": ["JSON", "CSV", "Excel", "Data Engineering"],
    "tagsEn": ["JSON", "CSV", "Excel", "Data Engineering"],
    "relatedTool": {
      "name": "JSON to CSV & Excel Converter",
      "nameEn": "JSON to CSV & Excel Converter",
      "slug": "json-to-csv",
      "description": "Convert JSON arrays to CSV spreadsheets or parse CSV back to JSON with an interactive table preview.",
      "descriptionEn": "Convert JSON arrays to CSV spreadsheets or parse CSV back to JSON with an interactive table preview."
    },
    "content": {
      "lead": "Modern REST and GraphQL APIs speak JSON natively, while finance teams, operations managers, and BI analysts work inside Excel and Google Sheets. Bridging the two cleanly saves hours of manual data wrangling.",
      "leadEn": "Modern REST and GraphQL APIs speak JSON natively, while finance teams, operations managers, and BI analysts work inside Excel and Google Sheets. Bridging the two cleanly saves hours of manual data wrangling.",
      "sections": [
        {
          "heading": "Common Pitfalls When Converting JSON to CSV",
          "headingEn": "Common Pitfalls When Converting JSON to CSV",
          "paragraphs": [
            "Naive string splitting often breaks as soon as text fields contain embedded commas, quotation marks, or inconsistent optional keys across array objects.",
            "Proper RFC-4180 CSV escaping wraps fields in double quotes and doubles internal quote marks while collecting the union of all object keys across rows so columns align accurately."
          ],
          "paragraphsEn": [
            "Naive string splitting often breaks as soon as text fields contain embedded commas, quotation marks, or inconsistent optional keys across array objects.",
            "Proper RFC-4180 CSV escaping wraps fields in double quotes and doubles internal quote marks while collecting the union of all object keys across rows so columns align accurately."
          ],
          "callout": {
            "title": "Never Paste Customer Exports Into Public Converters",
            "titleEn": "Never Paste Customer Exports Into Public Converters",
            "text": "API responses often hold customer emails, order totals, or internal IDs. Always run JSON-to-CSV transformations inside an offline browser-based tool rather than uploading files to remote backends.",
            "textEn": "API responses often hold customer emails, order totals, or internal IDs. Always run JSON-to-CSV transformations inside an offline browser-based tool rather than uploading files to remote backends.",
            "type": "warning"
          }
        },
        {
          "heading": "Round-Tripping Spreadsheets Back Into JSON",
          "headingEn": "Round-Tripping Spreadsheets Back Into JSON",
          "paragraphs": [
            "Once stakeholders edit pricing tiers or product catalogs in a spreadsheet, switching directions from CSV back to JSON turns clean header rows into ready-to-import configuration arrays within seconds."
          ],
          "paragraphsEn": [
            "Once stakeholders edit pricing tiers or product catalogs in a spreadsheet, switching directions from CSV back to JSON turns clean header rows into ready-to-import configuration arrays within seconds."
          ]
        }
      ]
    }
  }
];

/**
 * Returns localized version of a blog post according to current language
 */
export function getLocalizedBlogPost(post: BlogPost, lang: 'id' | 'en') {
  if (lang === 'en') {
    return {
      slug: post.slug,
      title: post.titleEn,
      excerpt: post.excerptEn,
      category: post.categoryEn,
      categorySlug: post.categorySlug,
      author: {
        name: post.author.name,
        role: post.author.roleEn,
      },
      date: post.dateEn,
      readTime: post.readTimeEn,
      tags: post.tagsEn,
      relatedTool: {
        name: post.relatedTool.nameEn,
        slug: post.relatedTool.slug,
        description: post.relatedTool.descriptionEn,
      },
      content: {
        lead: post.content.leadEn,
        sections: post.content.sections.map((s) => ({
          heading: s.headingEn || s.heading,
          paragraphs: s.paragraphsEn || s.paragraphs,
          list: s.listEn || s.list,
          callout: s.callout
            ? {
                title: s.callout.titleEn || s.callout.title,
                text: s.callout.textEn || s.callout.text,
                type: s.callout.type,
              }
            : undefined,
        })),
      },
    };
  }

  // Indonesian default
  return {
    slug: post.slug,
    title: post.title,
    excerpt: post.excerpt,
    category: post.category,
    categorySlug: post.categorySlug,
    author: post.author,
    date: post.date,
    readTime: post.readTime,
    tags: post.tags,
    relatedTool: post.relatedTool,
    content: post.content,
  };
}
