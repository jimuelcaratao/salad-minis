# Image Setup Instructions

To display your actual miniature images on the website, you'll need to:

## 1. Save Your Images

Save your miniature photos in the `public/images/` folder with these exact filenames:

- `chaos-skull-champion.jpg` - The dramatic bust with skulls and banners
- `orc-barbarian.jpg` - The fierce orc warrior
- `dragon-sorceress.jpg` - The elegant sorceress with dragon staff
- `red-hair-portrait.jpg` - The beautiful red-haired portrait bust
- `samurai-woman.jpg` - The warrior woman with smoke effects
- `goblin-berserker.jpg` - The dynamic leaping goblin
- `silver-paladin-wip.jpg` - The work-in-progress silver paladin

## 2. Image Requirements

- **Format**: JPG or PNG
- **Size**: Recommended 800x600 pixels or similar ratio
- **Quality**: High quality for best display

## 3. Quick Setup

1. Copy your images to: `public/images/`
2. Rename them to match the filenames above
3. Refresh your website - the images will appear automatically!

## 4. Adding More Images Later

To add more miniatures to your gallery:

1. Add the image to `public/images/`
2. Edit `src/data/paintings.ts`
3. Add a new painting object with:
   - Unique `id`
   - Descriptive `title` and `description`
   - `imageUrl: "/images/your-filename.jpg"`
   - Appropriate `category` and other details

The website will automatically display the new miniature in your gallery!
