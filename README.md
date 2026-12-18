# HaddadSAPConsultancy v2

Cloudflare Worker + Workers AI + static website. No GitHub Pages required for the Cloudflare version.

## Deploy
1. On the `cloudflare-ai` branch, add/replace these files at the exact paths in this ZIP.
2. Ensure Cloudflare Builds production branch is `cloudflare-ai`.
3. Set Cloudflare build command to `npm install` (or leave blank if the platform installs automatically), deploy command to `npm run deploy`.
4. Commit; wait for the Cloudflare build. `wrangler.jsonc` adds the AI binding and `src/index.js` provides server-side code.
5. In `public/index.html`, replace `const BOOKING_URL='';` with your actual Microsoft Bookings link. The earlier link in the original main-branch index.html is NOT copied automatically.
6. Test on the workers.dev URL. Keep the GitHub Pages main branch unchanged.

## Important
- This is a real AI chat, but responses are not automatically stored or emailed. The summary can be copied voluntarily.
- The code SAP10 is a novelty access code. It is validated in the browser and backend, but it is not real identity authentication. For real access control use Cloudflare Access.
- Do not submit corporate secrets or SAP credentials. The AI processes messages on Cloudflare.
- Model: @cf/meta/llama-3.1-8b-instruct; free allowance and availability depend on Cloudflare account limits.
- The AI has no direct access to SAP or Outlook and cannot confirm a booking.
- If Cloudflare build fails, inspect the deploy log before editing the application. Cloudflare project settings may override config values.
