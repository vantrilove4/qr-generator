import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Link2, QrCode, ScanLine, ShieldCheck, WifiOff } from "lucide-react";

export type EnglishPost = {
  slug: string;
  title: string;
  description: string;
  category: string;
  readTime: string;
  intro: string;
  sections: { heading: string; body: string; bullets?: string[] }[];
  faq: { question: string; answer: string }[];
};

export const englishPosts: EnglishPost[] = [
  {
    slug: "qrcode-la-gi", title: "What Is a QR Code? How It Works and How to Create One", description: "Learn how QR codes store information, how scanning works, and how to create a static QR code.", category: "QR basics", readTime: "5 min read",
    intro: "A QR Code is a two-dimensional barcode that stores information in a pattern of square modules. A phone camera can read the pattern and show the encoded text or open a link.",
    sections: [
      { heading: "How does a QR Code work?", body: "A scanner locates the three large finder patterns, reads the modules, and uses error correction to recover some damaged data. A QR Code can contain text or a URL. If it contains a URL, review the address before opening it." },
      { heading: "What can you use one for?", body: "Common uses include sharing a website, Wi-Fi access, contact details, a document link, or a short piece of text. The destination or data should be checked before the code is printed." },
      { heading: "Create and check a QR Code", body: "Choose a content type, enter the details, customize the appearance if needed, and generate the code. Scan the downloaded image with another phone and test the printed copy at its intended size." },
      { heading: "Keep the code easy to scan", body: "Longer data creates a denser pattern, which can be harder to read when printed small. Keep a clear margin around the code, use strong contrast, and avoid covering important modules with a logo." },
    ],
    faq: [
      { question: "Does a static QR Code expire?", answer: "The code has no built-in expiry date. A URL inside it may stop working if the destination page is deleted, moved, or made private." },
      { question: "What does QRFree create?", answer: "QRFree creates static codes for URLs, text, Wi-Fi, basic vCards, and cryptocurrency wallet addresses." },
    ],
  },
  {
    slug: "cach-tao-ma-qr-wifi", title: "How to Create a Wi-Fi QR Code", description: "Share Wi-Fi access without asking guests to type a long password, and check the security settings first.", category: "Wi-Fi QR", readTime: "4 min read",
    intro: "A Wi-Fi QR Code stores the network name, password, and security type. Compatible phones can offer to join the network after scanning; the exact prompt depends on the phone and camera app.",
    sections: [
      { heading: "Create the code", body: "Open the QR generator, select Wi-Fi, enter the exact SSID and password, choose the security type used by the router, and generate the code. Scan it with a second device before sharing." },
      { heading: "Check the network details", body: "Network names and passwords can be case-sensitive. Check spaces, punctuation, and whether the network uses WPA/WPA2, WEP, or no password. QRFree does not currently include fields for hidden networks or enterprise sign-in." },
      { heading: "Share it safely", body: "A Wi-Fi QR Code reveals the network credentials to anyone who can access it. Consider using a guest network when displaying a code in a café, office, or other shared space." },
    ],
    faq: [
      { question: "Why does my Wi-Fi QR Code fail to connect?", answer: "Check the SSID, password, and security type against the router settings. Generate a new code if the network password has changed." },
      { question: "Should I print a code for my main network?", answer: "If many people can see the code, a separate guest network can make access easier to manage." },
    ],
  },
  {
    slug: "quet-ma-qr-tren-dien-thoai", title: "How to Scan a QR Code on iPhone and Android", description: "Scan a QR Code with your phone camera, from a saved image, or from a copied picture.", category: "QR scanner", readTime: "4 min read",
    intro: "Most recent iPhone and Android phones can scan QR Codes with the built-in camera. If the code is already in a picture, use an image-scanning option instead of pointing the camera at the same screen.",
    sections: [
      { heading: "Scan with the camera", body: "Open the Camera app, point it steadily at the full code, and wait for the link or action prompt. Tap only after checking that the destination is the one you expect." },
      { heading: "Scan a saved or copied image", body: "Use a photo app or a browser-based scanner to read a QR Code from a saved image. QRFree can scan an uploaded picture, a pasted image from the clipboard, or a selected area of a screen capture." },
      { heading: "If the camera cannot read it", body: "Move closer or farther away, improve the lighting, clean the camera lens, and make sure the entire code and its clear margin are visible. A screenshot or clearer image may be easier to scan." },
    ],
    faq: [
      { question: "Do I need a separate QR app?", answer: "Many phones include QR scanning in the Camera app. If yours does not, use a trusted scanner or a browser-based tool." },
      { question: "Can I scan a QR Code shown on my own phone?", answer: "Yes. Save or copy the image, then scan it with an image-reading tool or another device." },
    ],
  },
  {
    slug: "ma-qr-co-an-toan-khong", title: "Are QR Codes Safe? How to Avoid QR Phishing", description: "Understand the risks behind QR links and check the destination before entering personal information.", category: "Security", readTime: "6 min read",
    intro: "A QR Code is a way to encode data; the risk depends on what it contains and what you do after scanning. A code can open a fake sign-in page, an unexpected payment page, or another misleading destination.",
    sections: [
      { heading: "Preview the destination", body: "Before opening a link, check its domain for misspellings or unexpected characters. Be cautious when a code asks you to act urgently, sign in, download an app, or enter payment details." },
      { heading: "Check codes in public places", body: "A sticker can be placed over a legitimate QR Code on a parking meter, table, or poster. Check that the printed code has not been covered or replaced." },
      { heading: "Use a trusted route for sensitive tasks", body: "For banking, account access, or payments, open the official app or type the known website address yourself. Do not rely on an unexpected QR code in an email or text message." },
    ],
    faq: [
      { question: "Can scanning a QR Code alone steal my password?", answer: "The main risk is usually the destination or action that follows, such as entering credentials on a spoofed page. Review the link and do not submit sensitive details unless you trust the site." },
      { question: "What should I do if the code looks suspicious?", answer: "Do not open the link or enter information. Reach the organization through a website or phone number you already know." },
    ],
  },
  {
    slug: "cach-tao-ma-qr-zalo", title: "How to Create a QR Code for Zalo", description: "Share a Zalo personal profile or Official Account with a QR Code and test the link before printing.", category: "Zalo QR", readTime: "4 min read",
    intro: "A QR Code can open a Zalo profile or Official Account link, making it easier for customers or contacts to find the right account without typing its name.",
    sections: [
      { heading: "Choose the right Zalo link", body: "Open the profile or Official Account you want people to reach and copy its share link. Check that it points to the intended account rather than an editing or administration page." },
      { heading: "Generate and test the QR Code", body: "Paste the copied URL into the QR generator, create the code, and scan it with a phone that is not logged into the same account. Confirm the profile name and visibility before printing." },
      { heading: "Add a clear call to action", body: "Place a short note such as “Scan to contact us” beside the code. Keep the QR image large enough and retain clear space around it." },
    ],
    faq: [
      { question: "Can a Zalo QR Code open a personal profile?", answer: "Yes, if the code contains a working share link to that profile and its visibility settings allow the viewer to access it." },
      { question: "Why does the code open the wrong account?", answer: "Recheck the copied link and scan the final image before sharing or printing." },
    ],
  },
  {
    slug: "cach-tao-ma-qr-facebook", title: "How to Create a QR Code for Facebook", description: "Create a QR Code for a Facebook profile or Page and check that people can view the destination.", category: "Facebook QR", readTime: "4 min read",
    intro: "A Facebook QR Code can send people to a profile or Page. The QR Code does not change the privacy settings of that destination, so test the link from another account before printing it.",
    sections: [
      { heading: "Copy the correct Facebook URL", body: "Open the profile or Page you want to share and copy its public link. Check the account name and avoid copying an administrative or private URL." },
      { heading: "Create and scan the QR Code", body: "Paste the URL into the generator, create the code, and scan it from a phone that is not signed in as the owner. Confirm that the destination is visible to the intended audience." },
      { heading: "Use it on printed materials", body: "Add a short instruction next to the code and print a test copy. Use a high-contrast design and avoid covering the QR modules with a logo." },
    ],
    faq: [
      { question: "Can I create a code for a Facebook Page?", answer: "Yes. Use the Page's public link and verify its visibility before sharing the QR Code." },
      { question: "Will the QR Code change Facebook privacy settings?", answer: "No. It only encodes the link you provide; Facebook controls who can view the destination." },
    ],
  },
  {
    slug: "cach-tao-ma-qr-thanh-toan-ngan-hang", title: "Bank Transfer QR Codes in Vietnam: VietQR Basics", description: "Learn how to create or scan a Vietnamese bank-transfer QR Code and verify the payment details before sending money.", category: "VietQR", readTime: "5 min read",
    intro: "In Vietnam, banking apps and compatible payment services can create QR Codes that prefill some transfer details. This guide is intended for people using Vietnamese bank-transfer services; availability and supported fields depend on the bank or payment app.",
    sections: [
      { heading: "Use a bank or trusted payment app", body: "For a transfer QR Code, start from the official banking or payment application. Select the recipient account and enter any amount or reference details offered by that app." },
      { heading: "Verify before confirming", body: "After scanning, compare the recipient name, account number, bank, amount, and transfer note with the information you were given. A QR Code does not guarantee that the recipient is legitimate." },
      { heading: "Do not confuse transfer and merchant payments", body: "A bank-transfer code and a merchant payment code can lead to different payment flows. Confirm the intended recipient and transaction in your banking app before authorizing it." },
    ],
    faq: [
      { question: "Should I create a payment QR with a general QR generator?", answer: "Use your bank or a trusted payment provider for payment instructions. A general QR generator only encodes data and does not validate a bank account." },
      { question: "Can a transfer QR Code contain a fixed amount?", answer: "Some bank apps support a preset amount or payment note. The available fields depend on the app and QR format." },
    ],
  },
  {
    slug: "qr-dong-va-qr-tinh-khac-nhau-the-nao", title: "Static vs Dynamic QR Codes: What Is the Difference?", description: "Compare static and dynamic QR Codes, including editable destinations, hosting, costs, and when each is appropriate.", category: "QR basics", readTime: "6 min read",
    intro: "A static QR Code stores its data directly in the symbol. A dynamic QR Code generally points to a redirect service, which can let the owner change the destination and collect scan analytics.",
    sections: [
      { heading: "Static QR Codes", body: "A static code is useful when its content is stable, such as Wi-Fi details, contact information, or a permanent URL. If the encoded link changes, the QR image must be generated again." },
      { heading: "Dynamic QR Codes", body: "A dynamic code can use a short redirect address that the service owner manages. Editing and scan reports depend on the provider, plan, and continued availability of the redirect service." },
      { heading: "Which type should you choose?", body: "Choose static for stable content and a code that does not depend on an account service. Consider dynamic when the destination must change after printing, and check the service terms and fees first." },
    ],
    faq: [
      { question: "Can I edit a static QR Code after printing?", answer: "No. The data is embedded in the symbol, so changing the destination requires a new code and usually a new print." },
      { question: "Does QRFree make dynamic QR Codes?", answer: "QRFree currently creates static QR Codes. It does not provide redirect-based editing or scan analytics." },
    ],
  },
  {
    slug: "cach-tao-ma-qr-google-maps", title: "How to Create a QR Code for a Google Maps Location", description: "Share a place, business, or set of directions with a QR Code and verify the map pin before printing.", category: "Google Maps", readTime: "5 min read",
    intro: "A Google Maps QR Code contains a link to a place or directions. The quality of the result depends on choosing and checking the right location link before generating the code.",
    sections: [
      { heading: "Copy the location link", body: "Find the place in Google Maps, check its name and map pin, then use the Share option to copy the link. For a private or unlisted destination, check whether the viewer will be able to access it." },
      { heading: "Create and test the code", body: "Paste the map link into the URL field, generate the QR Code, and scan it on another phone. Confirm that it opens the intended place or route rather than a nearby result." },
      { heading: "Use a short instruction", body: "For a shop, event, or printed invitation, add a note such as “Scan for directions.” Print a test copy and scan it at the distance visitors will use." },
    ],
    faq: [
      { question: "Can a QR Code open turn-by-turn directions?", answer: "It can open a Maps link that contains a location or route. The exact screen depends on the link and the device's map app." },
      { question: "Will the code update if I move my business?", answer: "A static QR Code keeps the link that was encoded. Generate a new code if the destination URL needs to change." },
    ],
  },
  {
    slug: "cach-tao-ma-qr-pdf", title: "How to Create a QR Code That Links to a PDF", description: "Create a QR Code for a publicly accessible PDF link and test access from a different device.", category: "PDF QR", readTime: "5 min read",
    intro: "A QR Code usually contains a URL to a PDF hosted online; it does not store the whole document. Anyone who scans it needs a working link and permission to view the file.",
    sections: [
      { heading: "Host the PDF and copy its link", body: "Upload the document to a hosting service or your website, set the access permissions, and copy the viewer link rather than an editing link." },
      { heading: "Create and test the QR Code", body: "Paste the share URL into the QR generator and create the code. Test it in a private browser window or on a device signed out of the file owner's account." },
      { heading: "Keep the destination stable", body: "If you replace or move the PDF, check whether its public URL stays the same. QRFree creates a static code, so a changed URL requires a new QR image." },
    ],
    faq: [
      { question: "Does the QR Code contain the PDF file?", answer: "No. QRFree encodes a link; the PDF must remain available at that destination." },
      { question: "Why does the file ask viewers to sign in?", answer: "The hosting service may restrict access. Review the sharing permissions and test the link from a separate account." },
    ],
  },
  {
    slug: "cach-tao-ma-qr-danh-thiep-vcard", title: "How to Create a QR Code Business Card (vCard)", description: "Share contact details with a vCard QR Code and test how the phone displays the contact before printing.", category: "vCard", readTime: "6 min read",
    intro: "A vCard QR Code can provide contact details that a compatible phone may offer to save as a new contact. QRFree currently supports a name and phone number in its vCard form.",
    sections: [
      { heading: "Enter accurate contact details", body: "Check the spelling of the name and use a phone number format that recipients can recognize. Avoid putting information in the code that you do not want to share publicly." },
      { heading: "Scan and save a test contact", body: "Scan the generated image with another phone and review the contact preview before saving. Different camera apps may display contact fields differently." },
      { heading: "Add a short instruction to the printed card", body: "A note such as “Scan to save my contact” explains what will happen. Keep the code at a practical size and leave clear space around it." },
    ],
    faq: [
      { question: "Can someone save my details directly from the code?", answer: "A compatible device may display a contact preview and let the user choose whether to save it." },
      { question: "What contact fields does QRFree support?", answer: "The current form supports a name and phone number." },
    ],
  },
  {
    slug: "nhung-loi-thuong-gap-khi-quet-ma-qr", title: "Common QR Code Scanning Problems and How to Fix Them", description: "Troubleshoot camera, image, print, and destination issues when a QR Code will not scan or open.", category: "QR scanner", readTime: "6 min read",
    intro: "When a QR Code does not work, the problem may be the camera, the printed symbol, the image, or the destination website. Check each part separately to find the cause.",
    sections: [
      { heading: "The camera cannot recognize the code", body: "Clean the camera lens, improve lighting, hold the phone steady, and show the complete code with its clear margin. If the code is on the same phone, scan the saved image instead." },
      { heading: "The image or printed code is unclear", body: "Avoid a blurry screenshot, stretching, low contrast, or a code that is too small. Try the original image or generate a new code from the source link." },
      { heading: "The QR scans but the page fails", body: "A successful scan only means the data was read. Check the URL, network connection, destination availability, and any sign-in or access restrictions." },
      { heading: "Test before distributing", body: "Scan the final exported file and a sample print on another phone. Confirm the content and destination, not just the appearance of the QR pattern." },
    ],
    faq: [
      { question: "Why does a QR Code scan but show an error page?", answer: "The code may contain a valid URL whose page is offline, moved, or access-restricted. Check the destination separately." },
      { question: "Can I scan a QR Code from a screenshot?", answer: "Yes. Upload or paste the screenshot into an image-capable scanner and select the code if needed." },
    ],
  },
  {
    slug: "rut-gon-link-la-gi", title: "What Is a URL Shortener? How Short Links Work", description: "Learn how URL shorteners redirect visitors, when to use short links, and what limitations to check first.", category: "Link shortener", readTime: "6 min read",
    intro: "A short link is a compact address that points to another URL. When someone opens it, the short-link service looks up the saved destination and redirects the browser. This makes an address easier to share, but adds a dependency on the redirect service.",
    sections: [
      { heading: "How is a short link different from the original URL?", body: "The original URL may contain a domain, path, and campaign parameters. A shortener creates a compact identifier and stores its mapping to the destination. The visitor shares the compact address, while the destination page and its access rules remain unchanged." },
      { heading: "What happens when someone opens one?", body: "The service saves the destination when the link is created. Later, a request to the short URL looks up that destination and returns a redirect. If the service or mapping stops working, the short link can fail even when the original page is still online." },
      { heading: "When are short links useful?", body: "They can save space in messages, printed materials, presentations, and QR Codes. A shorter URL may encode less data in a QR symbol, although contrast, print size, quiet zone, and image quality still affect scanning. Always test the final code." },
      { heading: "What should you check before choosing a service?", body: "Short links can hide the destination from someone looking at the address. They also rely on the provider staying available. QRFree links do not expire automatically, but the current tool does not let you edit a destination, set a custom alias, or manage a list of your links. Keep a copy of both URLs." },
    ],
    faq: [
      { question: "Does shortening a URL change the destination page?", answer: "No. The short URL redirects to the destination you entered; the destination controls its own content and access permissions." },
      { question: "Do short links automatically improve SEO rankings?", answer: "No ranking improvement is guaranteed. Short links mainly help with sharing and redirects; use useful content, canonical URLs, and relevant internal links for SEO." },
      { question: "Can I edit a QRFree destination after creating a short link?", answer: "The current QRFree tool does not support editing the destination. Create a new short link if you need a different URL." },
    ],
  },
  {
    slug: "cach-rut-gon-link", title: "How to Shorten a URL for Free and Test It Before Sharing", description: "Shorten a URL, preserve campaign parameters, test the redirect, and use the result in a QR Code.", category: "Link shortener", readTime: "5 min read",
    intro: "Shortening a URL takes only a few steps, but checking the destination first helps prevent broken links and lost campaign parameters. Use this workflow for public websites, product pages, documents, or event links.",
    sections: [
      { heading: "Step 1: Prepare the destination URL", body: "Open the page you want to share and copy its full address. Keep required UTM or campaign parameters. Test access in a private window or on a device that is not signed in, especially for documents or restricted pages." },
      { heading: "Step 2: Create and copy the short link", body: "Open QRFree's link shortener, paste the URL, and select Shorten link. Copy the result with the button. No account is required. A link created on localhost only works on that local machine; use the deployed website to create a public URL." },
      { heading: "Step 3: Open the result before publishing", body: "Paste the short URL into a browser or test it on another device. Confirm that it reaches the intended page and that campaign parameters remain present in the final URL. The current tool cannot edit an existing destination, so create a replacement if the URL is wrong." },
      { heading: "Use it in a QR Code", body: "After testing, paste the short URL into the QR generator, download the image, and scan it from another phone. For print, test a sample at the intended size and save the original URL alongside the short link. QRFree does not currently provide a personal link-management list." },
    ],
    faq: [
      { question: "Do I need to install an app to shorten a URL?", answer: "No. Use the browser tool. An Internet connection is required to save and redirect a short link." },
      { question: "Will a short link preserve UTM parameters?", answer: "If the URL you enter contains UTM parameters, they should remain in the destination. Open the short link and confirm the final URL before sharing." },
      { question: "Can I correct a link after creating it?", answer: "The current tool does not edit saved destinations. Create a new short link with the correct URL and replace the old one wherever you shared it." },
    ],
  },
  {
    slug: "rut-gon-link-cho-ma-qr", title: "Should You Shorten a Link Before Making a QR Code?", description: "When to use a short URL in a QR Code, how it affects data density, and how to test the printed result.", category: "Link shortener", readTime: "6 min read",
    intro: "If a destination URL is long, you may consider shortening it before generating a QR Code. This can reduce the amount of encoded data in some cases, but it does not automatically make a static QR Code editable. Understand the trade-offs before printing.",
    sections: [
      { heading: "How the URL affects a QR symbol", body: "A QR Code stores content as square modules. A longer URL usually contains more data and may require a larger QR version or a denser pattern, depending on encoding. A shorter URL can reduce data, but print quality, contrast, quiet zones, size, and camera conditions still matter." },
      { heading: "A short link is not automatically a dynamic QR Code", body: "A static QR Code can contain a short URL. Scanning it opens that URL, and the short-link service redirects to the original destination. Some platforms let owners edit destinations later, but that is a separate feature. QRFree currently does not let you edit a saved destination." },
      { heading: "A workflow for QR Codes with short links", body: "Prepare a public destination and check permissions. Create a short link, open it to verify the destination, then paste it into the QR generator. Download the code and test it on another phone. For menus, packaging, or signs, print a sample and scan it under real conditions." },
      { heading: "When to use the original URL instead", body: "Use the original URL when it is already short, when the destination domain should be visible, or when users need to inspect the address. A short link adds a redirect dependency; record the original URL and check that the short-link service remains available." },
    ],
    faq: [
      { question: "Does a short URL always make a QR Code easier to scan?", answer: "No. It may reduce encoded data, but size, contrast, quiet zone, print quality, and camera conditions still matter." },
      { question: "Can I change the destination after printing a QRFree code?", answer: "The current QRFree shortener does not support editing the destination. A changed destination requires a new short link and an updated QR image." },
      { question: "Can I put the original URL directly into a QR Code?", answer: "Yes. Use the original URL if it is short enough or if you want the destination domain to be visible to scanners." },
    ],
  },
  {
    slug: "link-rut-gon-co-an-toan-khong", title: "Are Shortened URLs Safe? How to Check Before Clicking", description: "Understand what short links hide, spot suspicious messages, and reduce risk before opening a link or QR Code.", category: "Link shortener", readTime: "7 min read",
    intro: "A short link is not automatically safe or unsafe. It is a redirect, and the destination may be difficult to identify from the short address alone. Check who sent it, inspect the domain, and verify the page before signing in or sharing personal information.",
    sections: [
      { heading: "Why should short links be checked?", body: "A compact address may not reveal the final domain or path. Attackers can use redirects to send people to fake sign-in pages, unwanted downloads, or requests for sensitive data. QR Codes can contain the same kinds of URLs." },
      { heading: "Steps to check a link before opening it", body: "Confirm that you expected the message and trust its sender. Look closely at the short domain. Be cautious of urgent claims such as an account being locked. After opening a page, inspect the address bar before entering credentials or paying; HTTPS alone does not prove a site is genuine.", bullets: ["Do not enter a password, one-time code, or bank details just because a QR page asks for them.", "Avoid opening unexpected downloads from a redirect.", "If unsure, confirm the message with the sender through another channel."] },
      { heading: "If you are creating a short link", body: "Use the tool for transparent content you are allowed to share. Open the result on another device, check its destination, and keep a copy of the original URL. QRFree redirects to the URL entered by the creator; it does not verify site ownership or certify the destination as safe. Anyone with the link can open it." },
      { heading: "When should you ignore a link?", body: "Ignore links from unknown sources, unexpected domains, high-pressure messages, or pages requesting secrets they do not need. If you already entered a password on a suspicious page, go to the official service directly and follow its security instructions." },
    ],
    faq: [
      { question: "Can I know the final URL just by looking at a short link?", answer: "Usually not. Only open links from trusted sources, inspect the address after redirection, and avoid entering sensitive data when uncertain." },
      { question: "Does QRFree scan links for malware?", answer: "No. The shortener redirects to the URL provided; it does not verify the site or guarantee that it is safe." },
      { question: "Is scanning a QR Code safer than clicking a link?", answer: "Not necessarily. A QR Code can contain a harmful URL like any other link. Review the address before opening it." },
    ],
  },
  {
    slug: "link-rut-gon-co-het-han-khong", title: "Do Shortened Links Expire? Expiration vs. Changing a Destination", description: "Learn why short links expire, how destination editing differs, and how to maintain QR Codes already in print.", category: "Link shortener", readTime: "6 min read",
    intro: "There is no universal expiration rule: links may expire based on a setting, subscription, or provider policy. Also distinguish a link staying active from the ability to change its destination; these are separate features.",
    sections: [
      { heading: "What is the difference between expiration and editing?", body: "Expiration determines how long a service resolves a short URL. Destination editing changes where that identifier sends visitors. A service might keep a link active but not let its owner edit the destination, or allow editing while still applying an expiration date." },
      { heading: "What can make a short link stop working?", body: "The original page can be removed, its permissions can change, or it can move to another URL. The short-link provider can also change its policy or stop operating. A short link is not a backup copy of the original page." },
      { heading: "How to maintain links used long term", body: "Save the original and shortened URLs in a project record. Note where QR Codes are placed, who maintains them, and when they were last checked. Test the redirect on a device that is not signed in. QRFree links do not expire automatically, but the current tool has no link dashboard or destination-editing feature." },
      { heading: "Choose a service based on how long you will use it", body: "A one-time message may need little management. A menu, product label, course handout, or sign should prompt you to check editing, reporting, backup, and retention policies before printing. If a destination changes, QRFree requires a new short link and a replacement QR image." },
    ],
    faq: [
      { question: "Do QRFree short links have an expiration date?", answer: "They do not expire automatically at present, but still depend on the short-link service and destination remaining available." },
      { question: "Does no automatic expiry mean a link is guaranteed forever?", answer: "No. It means there is no automatic timer currently; it is not a guarantee that the service will operate forever." },
      { question: "Can I keep the same QR image and change the website it opens?", answer: "QRFree currently does not let you edit the saved destination. Create a new short link and replace the QR image and any copies already in use." },
    ],
  },
];

const origin = "https://qrfree.io.vn";

export function EnglishHome() {
  return (
    <main className="min-h-screen bg-slate-50 text-slate-950">
      <header className="bg-slate-950 text-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-4 sm:px-8">
          <Link href="/en" className="flex shrink-0 items-center gap-3" aria-label="QRFree home"><Image src="/makeqr.png" alt="" width={42} height={42} className="h-10 w-10 rounded-xl object-cover" /><span className="text-xl font-extrabold tracking-tight">QR<span className="text-cyan-400">Free</span></span></Link>
          <nav aria-label="Main navigation" className="hidden items-center gap-6 text-sm font-medium text-slate-300 lg:flex"><Link href="/en/generate" className="hover:text-white">Create QR</Link><Link href="/en/scan" className="hover:text-white">Scan QR</Link><Link href="/en/shorten" className="hover:text-white">Shorten link</Link><Link href="/en/blog" className="hover:text-white">QR guides</Link></nav>
          <Link href="/en/generate" className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-cyan-400 px-4 py-2.5 text-sm font-bold text-slate-950 transition hover:bg-cyan-300 sm:px-5">Get started free <ArrowRight size={16} /></Link>
        </div>
      </header>

      <section className="relative isolate overflow-hidden bg-slate-950 text-white">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"><div className="absolute -left-32 top-0 h-[28rem] w-[28rem] rounded-full bg-cyan-500/15 blur-3xl" /><div className="absolute -right-20 bottom-0 h-[24rem] w-[24rem] rounded-full bg-indigo-500/15 blur-3xl" /></div>
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 py-14 sm:px-8 sm:py-20 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16 lg:py-24">
          <div>
            <p className="inline-flex items-center gap-2 rounded-full border border-cyan-300/20 bg-cyan-300/10 px-3.5 py-2 text-sm font-semibold text-cyan-200"><ShieldCheck size={16} /> Free tools · No account required</p>
            <h1 className="mt-6 max-w-2xl text-4xl font-extrabold leading-[1.08] tracking-tight sm:text-5xl lg:text-6xl">Create QR Codes, scan them<span className="mt-2 block text-cyan-300">and shorten links</span></h1>
            <p className="mt-6 max-w-2xl text-base leading-7 text-slate-300 sm:text-lg sm:leading-8">Create QR Codes for websites, Wi-Fi, text, and contacts; scan with a camera, image, or screen; and shorten URLs for easier sharing.</p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <Link href="/en/generate" className="inline-flex items-center justify-center gap-2 rounded-xl bg-cyan-400 px-6 py-3.5 font-bold text-slate-950 shadow-lg shadow-cyan-950/30 transition hover:-translate-y-0.5 hover:bg-cyan-300"><QrCode size={19} /> Create a free QR Code</Link>
              <Link href="/en/shorten" className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/20 bg-white/5 px-6 py-3.5 font-semibold text-white transition hover:border-white/40 hover:bg-white/10"><Link2 size={18} /> Shorten a link</Link>
            </div>
            <p className="mt-5 text-sm text-slate-400">Need to read a code? <Link href="/en/scan" className="font-semibold text-cyan-200 underline decoration-cyan-200/40 underline-offset-4 hover:text-white">Open the QR scanner</Link></p>
            <div className="mt-8 flex flex-wrap gap-x-6 gap-y-3 border-t border-white/10 pt-5 text-sm text-slate-300"><span>✓ QR data processed in your browser</span><span>✓ Customize colors, logos, and frames</span><span>✓ Create QR Codes offline</span></div>
          </div>

          <div className="mx-auto w-full max-w-lg">
            <div className="rounded-[2rem] border border-white/10 bg-white/[0.06] p-3 shadow-2xl shadow-black/20 backdrop-blur sm:p-5">
              <div className="rounded-3xl bg-white p-5 text-slate-900 shadow-xl sm:p-7">
                <div className="flex items-start justify-between gap-4"><div><p className="text-sm font-bold">Static QR Code</p><p className="mt-1 text-sm text-slate-500">One code, many ways to use it</p></div><span className="rounded-full bg-emerald-50 px-3 py-1.5 text-xs font-semibold text-emerald-700">Ready to scan</span></div>
                <Image src="/qr-demo.png" alt="Example QR Code created with QRFree" width={320} height={320} fetchPriority="high" className="mx-auto mt-4 aspect-square w-full max-w-[320px] rounded-2xl object-contain" />
                <div className="mt-4 grid gap-2 sm:grid-cols-3"><div className="rounded-xl bg-cyan-50 px-3 py-2.5 text-center text-xs font-semibold text-cyan-900">Links & websites</div><div className="rounded-xl bg-blue-50 px-3 py-2.5 text-center text-xs font-semibold text-blue-900">Wi-Fi & text</div><div className="rounded-xl bg-violet-50 px-3 py-2.5 text-center text-xs font-semibold text-violet-900">Contacts</div></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section aria-labelledby="tools-heading-en" className="bg-white px-5 py-16 sm:px-8 sm:py-20">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto mb-9 max-w-2xl text-center"><p className="text-sm font-bold uppercase tracking-[0.14em] text-cyan-700">QRFree tools</p><h2 id="tools-heading-en" className="mt-3 text-3xl font-extrabold tracking-tight sm:text-4xl">Everything you need for QR Codes and links</h2><p className="mt-4 leading-7 text-slate-600">Choose a tool, use it in your browser, and get started without an account.</p></div>
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            <Link href="/en/generate" className="group flex flex-col rounded-3xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:border-cyan-300 hover:shadow-lg sm:p-7"><span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-cyan-100 text-cyan-800"><QrCode size={24} /></span><h3 className="mt-5 text-xl font-bold tracking-tight">Free QR Code generator</h3><p className="mt-3 flex-1 leading-7 text-slate-600">Create codes for URLs, Wi-Fi, text, contacts, or wallets. Customize colors, add a logo or frame, and download PNG or PDF.</p><span className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-cyan-800">Create a QR Code <ArrowRight size={16} className="transition group-hover:translate-x-1" /></span></Link>
            <Link href="/en/scan" className="group flex flex-col rounded-3xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:border-blue-300 hover:shadow-lg sm:p-7"><span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-100 text-blue-800"><ScanLine size={24} /></span><h3 className="mt-5 text-xl font-bold tracking-tight">Online QR Code scanner</h3><p className="mt-3 flex-1 leading-7 text-slate-600">Scan with your camera, upload an image, paste a copied picture, or select the QR area on your screen.</p><span className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-blue-800">Scan a QR Code <ArrowRight size={16} className="transition group-hover:translate-x-1" /></span></Link>
            <Link href="/en/shorten" className="group flex flex-col rounded-3xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:border-violet-300 hover:shadow-lg sm:p-7"><span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-violet-100 text-violet-800"><Link2 size={24} /></span><h3 className="mt-5 text-xl font-bold tracking-tight">Free link shortener</h3><p className="mt-3 flex-1 leading-7 text-slate-600">Make a shorter URL to share or use in a QR Code. No sign-in required; links do not expire automatically.</p><span className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-violet-800">Shorten a link <ArrowRight size={16} className="transition group-hover:translate-x-1" /></span></Link>
          </div>
        </div>
      </section>

      <section aria-labelledby="create-qr-heading-en" className="px-5 py-16 sm:px-8 sm:py-20">
        <div className="mx-auto grid max-w-7xl items-start gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <div className="lg:sticky lg:top-10"><p className="text-sm font-bold uppercase tracking-[0.14em] text-cyan-800">Get started in a few steps</p><h2 id="create-qr-heading-en" className="mt-3 text-3xl font-extrabold tracking-tight sm:text-4xl">How to create a free QR Code</h2><p className="mt-4 leading-7 text-slate-600">Choose what to encode, customize the design, then download and scan the code before sharing.</p><Link href="/en/generate" className="mt-6 inline-flex items-center gap-2 rounded-xl bg-slate-950 px-5 py-3 font-bold text-white transition hover:bg-slate-800">Open the QR generator <ArrowRight size={16} /></Link></div>
          <ol className="grid gap-4 sm:grid-cols-3">
            <li className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm"><span className="text-sm font-extrabold text-cyan-700">01</span><h3 className="mt-3 text-lg font-bold">Enter your content</h3><p className="mt-2 text-sm leading-6 text-slate-600">Use a URL, Wi-Fi details, text, contact information, or a wallet address.</p></li>
            <li className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm"><span className="text-sm font-extrabold text-cyan-700">02</span><h3 className="mt-3 text-lg font-bold">Customize the code</h3><p className="mt-2 text-sm leading-6 text-slate-600">Choose colors, add a logo, and select a frame to fit your use case.</p></li>
            <li className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm"><span className="text-sm font-extrabold text-cyan-700">03</span><h3 className="mt-3 text-lg font-bold">Download and scan</h3><p className="mt-2 text-sm leading-6 text-slate-600">Download PNG or PDF, then scan the result before printing or sharing.</p></li>
          </ol>
        </div>
      </section>

      <section className="px-5 pb-16 sm:px-8 sm:pb-20"><div className="relative mx-auto max-w-7xl overflow-hidden rounded-[2rem] border border-violet-200 bg-gradient-to-br from-violet-50 via-white to-cyan-50 p-6 sm:p-9 lg:flex lg:items-center lg:justify-between lg:gap-10"><div aria-hidden="true" className="absolute -right-12 -top-16 h-56 w-56 rounded-full bg-violet-300/20 blur-3xl" /><div className="relative flex items-start gap-4 sm:gap-5"><div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-violet-100 text-violet-800 sm:h-14 sm:w-14"><Link2 size={25} /></div><div className="max-w-3xl"><p className="text-sm font-bold text-violet-800">Share with a shorter URL</p><h2 className="mt-2 text-2xl font-extrabold tracking-tight sm:text-3xl">Shorten a link to share or add to a QR Code</h2><p className="mt-3 leading-7 text-slate-600">Create a short link without signing in. The destination is stored so redirects keep working. Links do not expire automatically, and their destination cannot currently be edited after creation.</p></div></div><Link href="/en/shorten" className="relative mt-6 inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-violet-700 px-5 py-3 font-bold text-white transition hover:bg-violet-800 lg:mt-0">Shorten a link for free <ArrowRight size={16} /></Link></div></section>

      <section className="bg-emerald-950 px-5 py-14 text-white sm:px-8 sm:py-16"><div className="mx-auto flex max-w-7xl flex-col gap-7 lg:flex-row lg:items-center lg:justify-between"><div className="flex items-start gap-4 sm:gap-5"><div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-emerald-200/20 bg-emerald-200/10 text-emerald-200"><WifiOff size={24} /></div><div className="max-w-3xl"><p className="text-sm font-bold uppercase tracking-[0.12em] text-emerald-200">Offline support</p><h2 className="mt-2 text-2xl font-extrabold tracking-tight sm:text-3xl">Create and download QR Codes without a connection</h2><p className="mt-3 leading-7 text-emerald-50/80">Open the QR generator while online so it is saved on your device. You can then create and download QR Codes offline. Link shortening and usage counters need an Internet connection.</p></div></div><Link href="/en/generate" className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl border border-emerald-200/30 bg-emerald-200/10 px-5 py-3 font-bold text-emerald-50 transition hover:bg-emerald-200/20">Create a QR Code offline <ArrowRight size={16} /></Link></div></section>

      <section aria-labelledby="guides-heading-en" className="bg-white px-5 py-16 sm:px-8 sm:py-20"><div className="mx-auto max-w-7xl"><div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between"><div><p className="text-sm font-bold uppercase tracking-[0.14em] text-cyan-700">Learn more</p><h2 id="guides-heading-en" className="mt-2 text-3xl font-extrabold tracking-tight">QR Code guides and tips</h2></div><Link href="/en/blog" className="inline-flex items-center gap-2 text-sm font-bold text-cyan-800 hover:text-cyan-950">Browse all guides <ArrowRight size={16} /></Link></div><div className="mt-7 grid gap-4 md:grid-cols-3">
        <Link href="/en/blog/qrcode-la-gi" className="group rounded-2xl border border-slate-200 p-5 transition hover:border-cyan-300 hover:bg-cyan-50/50"><span className="text-xs font-bold uppercase tracking-wide text-slate-500">QR basics</span><h3 className="mt-3 font-bold leading-6 text-slate-900 group-hover:text-cyan-800">What is a QR Code and how does it work?</h3><span className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-cyan-800">Read the guide <ArrowRight size={15} /></span></Link>
        <Link href="/en/blog/cach-tao-ma-qr-wifi" className="group rounded-2xl border border-slate-200 p-5 transition hover:border-cyan-300 hover:bg-cyan-50/50"><span className="text-xs font-bold uppercase tracking-wide text-slate-500">How-to</span><h3 className="mt-3 font-bold leading-6 text-slate-900 group-hover:text-cyan-800">How to create a Wi-Fi QR Code</h3><span className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-cyan-800">Read the guide <ArrowRight size={15} /></span></Link>
        <Link href="/en/blog/rut-gon-link-cho-ma-qr" className="group rounded-2xl border border-slate-200 p-5 transition hover:border-cyan-300 hover:bg-cyan-50/50"><span className="text-xs font-bold uppercase tracking-wide text-slate-500">Links & QR</span><h3 className="mt-3 font-bold leading-6 text-slate-900 group-hover:text-cyan-800">Should you shorten a link before making a QR Code?</h3><span className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-cyan-800">Read the guide <ArrowRight size={15} /></span></Link>
      </div></div></section>

      <section aria-labelledby="faq-heading-en" className="px-5 py-16 sm:px-8 sm:py-20"><div className="mx-auto max-w-4xl"><div className="text-center"><p className="text-sm font-bold uppercase tracking-[0.14em] text-cyan-800">Frequently asked questions</p><h2 id="faq-heading-en" className="mt-3 text-3xl font-extrabold tracking-tight sm:text-4xl">Using QRFree</h2></div><div className="mt-8 divide-y divide-slate-200 rounded-3xl border border-slate-200 bg-white px-5 sm:px-7">
        <details className="group py-5"><summary className="cursor-pointer list-none pr-8 font-bold text-slate-900">Is QRFree free to use? Do I need an account?<span aria-hidden="true" className="float-right text-cyan-700 transition group-open:rotate-45">+</span></summary><p className="mt-3 max-w-3xl leading-7 text-slate-600">QRFree&apos;s QR generator, scanner, and link shortener are free to use without creating an account.</p></details>
        <details className="group py-5"><summary className="cursor-pointer list-none pr-8 font-bold text-slate-900">Can I create QR Codes offline?<span aria-hidden="true" className="float-right text-cyan-700 transition group-open:rotate-45">+</span></summary><p className="mt-3 max-w-3xl leading-7 text-slate-600">Yes. Open the QR generator while online to save it on your device, then create and download QR Codes offline. Usage counters need an Internet connection.</p></details>
        <details className="group py-5"><summary className="cursor-pointer list-none pr-8 font-bold text-slate-900">Can I scan a QR Code from an image or my screen?<span aria-hidden="true" className="float-right text-cyan-700 transition group-open:rotate-45">+</span></summary><p className="mt-3 max-w-3xl leading-7 text-slate-600">Yes. Use the camera, upload an image, paste a copied image, or select the area containing the code on your screen.</p></details>
        <details className="group py-5"><summary className="cursor-pointer list-none pr-8 font-bold text-slate-900">Can I change or expire a short link?<span aria-hidden="true" className="float-right text-cyan-700 transition group-open:rotate-45">+</span></summary><p className="mt-3 max-w-3xl leading-7 text-slate-600">Short links do not expire automatically, but their destination cannot currently be edited. Create a new link if the destination changes.</p></details>
        <details className="group py-5"><summary className="cursor-pointer list-none pr-8 font-bold text-slate-900">What data does QRFree store?<span aria-hidden="true" className="float-right text-cyan-700 transition group-open:rotate-45">+</span></summary><p className="mt-3 max-w-3xl leading-7 text-slate-600">QR content is processed in your browser. The destination URL for a shortened link is stored on the server so the redirect can work.</p></details>
      </div></div></section>

      <footer className="bg-slate-950 px-5 py-9 text-center text-sm text-slate-400 sm:px-8"><Link href="/en" className="text-lg font-extrabold text-white">QR<span className="text-cyan-400">Free</span></Link><p className="mt-2">Create QR Codes, scan them, and shorten links for free</p><nav aria-label="Additional links" className="mt-5 flex flex-wrap justify-center gap-x-5 gap-y-3"><Link href="/en/generate" className="hover:text-white">Create QR</Link><Link href="/en/scan" className="hover:text-white">Scan QR</Link><Link href="/en/shorten" className="hover:text-white">Shorten link</Link><Link href="/en/blog" className="hover:text-white">Blog</Link><Link href="/en/about" className="hover:text-white">About</Link><Link href="/en/contact" className="hover:text-white">Contact</Link><Link href="/en/privacy" className="hover:text-white">Privacy</Link><Link href="/en/terms" className="hover:text-white">Terms</Link></nav><p className="mt-6 text-xs text-slate-600">© 2026 QRFree.io.vn · Made with ❤️ by TriNguyen</p></footer>
    </main>
  );
}

export function EnglishBlogArticle({ post }: { post: EnglishPost }) {
  const path = `/en/blog/${post.slug}`;
  const isLinkArticle = post.category === "Link shortener";
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.description,
    inLanguage: "en-US",
    mainEntityOfPage: `${origin}${path}`,
    author: { "@type": "Organization", name: "QRFree", url: `${origin}/en/about` },
    publisher: { "@type": "Organization", name: "QRFree", url: origin },
  };
  return (
    <main className="min-h-screen bg-[#020617] text-white"><div className="relative z-10 mx-auto max-w-5xl px-5 py-14 sm:px-8">
      <nav aria-label="Breadcrumb" className="mb-8 flex gap-2 text-sm text-slate-400"><Link href="/en">Home</Link><span>/</span><Link href="/en/blog">Blog</Link><span>/</span><span aria-current="page" className="text-slate-200">{post.title}</span></nav>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }} />
      <header className="rounded-3xl border border-cyan-500/20 bg-white/5 p-8"><span className="rounded-full bg-cyan-500/10 px-4 py-1 text-sm text-cyan-300">{post.category}</span><h1 className="mt-6 text-3xl font-extrabold leading-tight sm:text-5xl">{post.title}</h1><div className="mt-5 flex gap-6 text-sm text-slate-400"><span>By QRFree</span><span>{post.readTime}</span></div><p className="mt-6 leading-8 text-slate-300">{post.intro}</p></header>
      <article className="mx-auto mt-10 max-w-3xl space-y-9">{post.sections.map((section) => <section key={section.heading} className="border-b border-white/10 pb-8"><h2 className="mb-4 text-2xl font-bold tracking-tight sm:text-3xl">{section.heading}</h2><p className="leading-8 text-slate-300">{section.body}</p>{section.bullets && <ul className="mt-4 list-disc space-y-2 pl-6 leading-7 text-slate-300">{section.bullets.map((item) => <li key={item}>{item}</li>)}</ul>}</section>)}</article>
      <section className="mx-auto mt-12 max-w-3xl border-t border-white/10 pt-8"><h2 className="mb-5 text-2xl font-bold">Frequently asked questions</h2><div className="divide-y divide-white/10 rounded-2xl border border-white/10 px-5">{post.faq.map((item) => <details key={item.question} className="group py-4"><summary className="cursor-pointer font-semibold text-slate-100">{item.question}</summary><p className="mt-3 leading-7 text-slate-300">{item.answer}</p></details>)}</div></section>
      <section className="mx-auto mt-14 max-w-3xl rounded-3xl border border-cyan-500/20 bg-cyan-500/10 p-8 text-center"><h2 className="text-2xl font-bold">{isLinkArticle ? "Create a short link for your URL" : "Create a QR Code for your own content"}</h2><p className="mt-3 text-slate-300">{isLinkArticle ? "Shorten a URL, test the redirect, and use it for sharing or in a QR Code." : "Generate a static QR Code in your browser, then scan it before sharing."}</p><div className="mt-6 flex flex-wrap justify-center gap-3"><Link href={isLinkArticle ? "/en/shorten" : "/en/generate"} className="rounded-xl bg-cyan-400 px-6 py-3 font-bold text-slate-950">{isLinkArticle ? "Shorten a link" : "Create a QR Code"}</Link>{isLinkArticle && <Link href="/en/generate" className="rounded-xl border border-cyan-300/30 px-6 py-3 font-bold text-white">Create a QR Code</Link>}</div></section>
    </div></main>
  );
}

export function EnglishStaticPage({ page }: { page: "about" | "contact" | "privacy" | "terms" }) {
  const pages = {
    about: { title: "About QRFree", text: ["QRFree.io.vn is a free online QR Code generator and scanner for everyday use.", "The tool creates static codes for URLs, text, Wi-Fi, basic vCards, and cryptocurrency wallet addresses. You can customize colors, add a logo, and download PNG or PDF.", "QRFree can also scan a QR Code with your camera or from an uploaded or copied image. Our goal is to keep these tools simple and accessible in your browser."], heading: "Our mission", detail: "Make QR Code technology easier to use through a free, friendly, and reliable platform." },
    contact: { title: "Contact QRFree", text: ["For support, bug reports, or suggestions, email us at the address below."], heading: "Support email", detail: "nvantri93@gmail.com" },
    privacy: { title: "Privacy Policy", text: ["QRFree is designed to process QR content in your browser. QR history is stored in local storage, and we do not store QR content on our servers.", "If you use the link shortener, the destination URL is stored in our database so the short link keeps working. We also record its click count. Short links do not expire automatically.", "We use analytics and basic service metrics to understand usage and improve the site. These may include browser or device information and tool usage counts.", "The QR scanner reads images in your browser. Do not encode or share information you do not want other people to access."], heading: "Questions about privacy?", detail: "Contact us at nvantri93@gmail.com." },
    terms: { title: "Terms of Use", text: ["You may use QRFree to create and scan QR Codes for lawful purposes. Do not use the service to harm others, violate rights, or distribute deceptive or illegal content.", "QRFree encodes the data you provide. You are responsible for checking the destination, permissions, and content before sharing or printing a code.", "The service is provided as-is. QRFree is not responsible for third-party destinations or content encoded by users."], heading: "Questions", detail: "Contact us at nvantri93@gmail.com." },
  }[page];
  return <main className="mx-auto max-w-3xl space-y-7 px-6 py-14"><h1 className="text-3xl font-bold">{pages.title}</h1><div className="space-y-4 leading-8 text-muted-foreground">{pages.text.map((line) => <p key={line}>{line}</p>)}</div><section className="rounded-xl border p-6"><h2 className="mb-3 text-xl font-semibold">{pages.heading}</h2><p className="leading-7 text-muted-foreground">{page === "contact" ? <a className="text-cyan-600 hover:underline dark:text-cyan-400" href="mailto:nvantri93@gmail.com">{pages.detail}</a> : pages.detail}</p></section><Link href="/en" className="inline-flex rounded-lg bg-cyan-500 px-5 py-3 font-medium text-black">← Back to home</Link></main>;
}

