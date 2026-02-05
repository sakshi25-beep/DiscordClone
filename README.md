# Discord Landing Page Clone 🎮

A high-fidelity, fully responsive landing page clone of **Discord**, built using **Tailwind CSS**. This project demonstrates advanced mastery of utility-first styling, custom theme configurations, and complex responsive layouts.

## ✨ Features

* **Custom Tailwind Configuration:** Implemented a custom theme extension to match Discord's official color palette (`discord_blue`, `discord_green`, `discord_gray`).
* **Pixel-Perfect Hero Section:** Replicated the "IMAGINE A PLACE..." hero area with layered SVG illustrations and a centered call-to-action.
* **Fully Responsive Design:** * **Desktop:** Full-width navigation and multi-image background.
    * **Tablet/Mobile:** Hamburger menu, adjusted padding, and mobile-specific "Download" buttons.
* **Alternating Feature Sections:** Used Flexbox with `flex-col` and `md:flex-row` to create a professional alternating layout for features.
* **Complete Footer:** A deep-footer implementation with 4 columns for links and social media icons using FontAwesome.
* **Smooth Typography:** Integrated Discord-style fonts (`gg sans`, `GingtoNord`) for an authentic brand feel.

## 🛠️ Tech Stack

* **HTML5:** Semantic structure for high accessibility.
* **Tailwind CSS:** Utility classes for rapid, responsive UI development.
* **FontAwesome:** For social media and UI icons.
* **Vite/JavaScript:** Modular script integration for main logic.



## 📁 Key Code Highlights

### 🎨 Custom Theme Extension
I extended the Tailwind theme in the HTML to ensure color consistency throughout the project:
```javascript
tailwind.config = {
  theme: {
    extend: {
      colors: {
        discord_blue: '#5865f2',
        discord_green: '#3ba55c',
        discord_gray: '#313338',
        discord_server: '#1e1f22',
      }
    }
  }
}
