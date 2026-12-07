# Kantin Bunga

A responsive bilingual flower storefront in **Indonesian and English**, powered by JSON data.

## Language selector

Visitors can switch between **ID** and **EN** in the website header. The default language is configured with `defaultLanguage` in `data/config.json`.

## Update content through JSON

- `data/store.json`: store name, tagline, WhatsApp number, bilingual announcement and contact message.
- `data/products.json`: product names, bilingual descriptions, prices, categories and image data.
- `data/config.json`: language copy, category labels, theme colors, pagination and WhatsApp order templates.

Text that needs translation uses an object with `id` and `en` values. Example:

```json
{
  "announcement": {
    "id": "Bunga segar, dirangkai dengan sepenuh hati",
    "en": "Fresh flowers, thoughtfully arranged"
  }
}
```

Product descriptions use the same structure:

```json
{
  "detail": {
    "id": "Mawar merah muda",
    "en": "Pink roses"
  }
}
```

Set `whatsappNumber` in `data/store.json` to the business number in international format, digits only (for example `6281234567890`). The order template is localized in `data/config.json` and uses `{item}` for the product name.

Change `pageSize` to adjust the number of products per page. The default is 4. Categories and their translated labels are configured in `categories`. All visible page copy is in `labels.id` and `labels.en`.

## Local preview

The site loads JSON using `fetch()`, so serve it over HTTP rather than opening `index.html` directly:

```bash
python -m http.server 8000
```

Open http://localhost:8000.
