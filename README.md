# Vibhar Group

A colorful, static website for Vibhar Group's community awareness work in Hyderabad. It includes services, health awareness updates, illustrative communities, membership and community enrollment, and Contact Us.

## Local development

Use Node.js 22 or newer and Bun:

```sh
bun install --frozen-lockfile
bun run dev
```

## Static build

```sh
bun install --frozen-lockfile
bun run build
```

The complete nginx-ready static website is exported to `dist/static/`. Every public page is checked before export; no Node.js process, database, or application server is needed in production. The separate `dist/client/`, `dist/server/`, and publishing metadata are retained for Lovable publishing—do not upload those to nginx.

## Deploy to nginx

Build locally or in CI, then copy the static files to the server:

```sh
rsync -av --delete dist/static/ user@your-server:/tmp/vibhar/
ssh user@your-server 'sudo mkdir -p /var/www/vibhar && sudo rsync -av --delete /tmp/vibhar/ /var/www/vibhar/'
```

Copy `deploy/nginx.conf` into nginx's site configuration, adjust `server_name` if desired, then enable and reload it. On Ubuntu/Debian:

```sh
sudo cp deploy/nginx.conf /etc/nginx/sites-available/vibhar
sudo ln -s /etc/nginx/sites-available/vibhar /etc/nginx/sites-enabled/vibhar
sudo nginx -t
sudo systemctl reload nginx
```

If another default site is enabled, remove or adjust it so the intended site answers on port 80. Configure HTTPS with your preferred certificate tool before launching publicly.

## Form email delivery

Contact, membership, and community enrollment forms use FormSubmit's fixed recipient endpoint for `support@vibhargroup.org`. Form submissions are not stored in the previous database.

After the first real submission, FormSubmit sends an activation email to `support@vibhargroup.org`. Open that mailbox and confirm activation; submissions cannot arrive until this one-time step is complete. Test the form again afterward to confirm delivery. Keep the FormSubmit endpoint and recipient unchanged unless the organization's delivery address changes.
