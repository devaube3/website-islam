# LenteraHati — Download Portal (Static PWA)

Static Progressive Web App distribution portal for **LenteraHati** (`By PT. Aube Tera Indonesia`).  
Ready to upload directly to any Nginx static VPS directory without Node.js, npm, or Docker on the server.

## Folder Structure

```text
lenterahati-download-pwa/
├── index.html
├── manifest.json
├── sw.js
├── README.md
├── assets/
│   └── icons/
│       ├── favicon.ico
│       ├── logo192.png
│       └── logo512.png
├── css/
│   └── styles.css
├── downloads/
│   └── LenteraHati-Release.apk
└── js/
    ├── app.js
    ├── i18n.js
    └── qr.js
```

## Updating Web App PWA Link

Open `js/app.js` and update `APP_CONFIG.webPwaUrl` to your permanent HTTPS web app URL before uploading to production.

## Local Preview

```bash
python3 -m http.server 4174
```

Then open `http://localhost:4174` in your browser.

## Nginx Production Configuration (VPS)

```nginx
server {
    listen 443 ssl http2;
    server_name download.lenterahati.com;

    root /var/www/lenterahati-download-pwa;
    index index.html;

    types {
        application/vnd.android.package-archive apk;
        application/manifest+json json webmanifest;
    }

    location = /sw.js {
        add_header Cache-Control "no-cache, no-store, must-revalidate";
    }

    location = /manifest.json {
        add_header Cache-Control "no-cache, no-store, must-revalidate";
    }

    location /downloads/ {
        add_header Content-Disposition "attachment";
        add_header Cache-Control "public, max-age=3600";
    }

    location / {
        try_files $uri $uri/ /index.html;
    }
}
```
