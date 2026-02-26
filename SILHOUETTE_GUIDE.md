# Silhouette Image Setup Guide

## What You Need to Do

The portfolio uses a silhouette image as a background effect in the **About** section. Here's how to prepare it:

### Step 1: Remove Background from Your Image

You need to create a silhouette with ONLY your shape visible (no background, no other elements).

**Option A: Use Online Tools (Easiest)**

1. Go to https://www.remove.bg/ or https://photoscissors.com/
2. Upload your side profile image (the second photo you provided)
3. Download the PNG with transparent background
4. The tool will automatically remove everything except you

**Option B: Use Photo Editor**

1. Open your side profile image in Photoshop, GIMP, or Photopea
2. Use the "Magic Wand" or "Select Subject" tool to select yourself
3. Invert selection and delete the background
4. You should now have only your silhouette on a transparent background

### Step 2: Convert to Light Grey Silhouette

After removing the background:

1. Open the image in any photo editor
2. Apply these effects:
   - Convert to grayscale
   - Increase brightness to make it light grey
   - Adjust levels/curves to make it a uniform light grey color
   - The silhouette should be light grey (#D1D5DB or similar)
3. Save as PNG (to preserve transparency)

**Quick CSS Alternative:**
You can skip manual editing - the CSS will automatically apply:
- Grayscale filter
- Brightness increase (1.5x)
- Contrast reduction (0.5)
- Screen blend mode for light grey effect

### Step 3: Save the Image

1. Navigate to: `abdul-portfolio/public/`
2. Save your prepared image as: `silhouette.png` (PNG format for transparency)

### Step 4: Also Add Your Profile Photo

Save your first image (formal photo) as:
- `abdul-portfolio/public/profile.jpg`

## Current Behavior

The silhouette:
- Appears as a light grey background shape in the About section
- Has 60% opacity (constant, no hover change)
- Only your shape is visible (transparent background)
- Uses "screen" blend mode for a ghostly light grey effect
- Positioned center and contained within the section
- Brightness increased to 1.5x for lighter appearance
- Contrast reduced to 0.5 for softer edges

## What It Should Look Like

The final effect should be:
- Your silhouette shape in light grey
- No background visible
- Subtle and elegant
- Doesn't distract from the content
- Creates depth and visual interest

## File Format

- Use PNG format (not JPG) to preserve transparency
- Recommended size: 1000x1000px or larger
- Make sure the background is fully transparent

## Testing

After placing the image:
1. Restart your dev server
2. Navigate to the About section
3. You should see a light grey silhouette of yourself in the background
4. The silhouette should be subtle and not overpower the content

That's it! The CSS handles all the styling automatically.

