# Pawsitive Pet Academy

## Project Description

Pawsitive Pet Academy is a standalone, fictional pet training and education website created for WDE5020POE Part 2. It helps pet owners explore training courses, learn about services, contact the academy and complete a sample registration form. All illustrations are original local SVG files included in this project; no Part 1 files or external image services are required.

The site is a front-end demonstration only. Course prices, contact details and testimonials are fictional. Forms do not transmit or store submitted information.

## Technologies Used

- HTML5
- CSS3
- JavaScript
- Visual Studio Code
- GitHub

There are no frameworks, build steps, external libraries or package dependencies. Open `index.html` directly in a browser to use the website.

## Part 2 Features

- One shared external `style.css` stylesheet and a CSS reset.
- Consistent typography, colour, spacing and component styling.
- Flexbox for navigation, button groups, course details, contact details and footer layout.
- CSS Grid for hero, feature, course, service, testimonial and form layouts.
- Reusable buttons with hover, visible focus and active states.
- Responsive local SVG illustrations with meaningful alternative text where informative.
- Contact and registration form styling, labels and native input constraints.
- Basic JavaScript for the mobile navigation, contact form feedback, registration validation and password confirmation.
- Semantic page structure, keyboard-visible focus, skip links, current-page navigation and status announcements.
- CSS breakpoints at 1200px, 900px and 600px, plus reduced-motion support.

## Responsive Design

- **Desktop:** Horizontal navigation, roomy two-column hero and split sections, and multi-column course, service and feature cards.
- **Tablet:** Navigation switches to a JavaScript-controlled menu, typography and gaps reduce, and card grids use fewer columns.
- **Mobile:** Content stacks into single-column layouts, form fields and cards fit narrow screens, navigation remains available through the menu button and action buttons stack.

## Testing

Open `index.html` in a current browser. Use browser developer tools' responsive/device mode and inspect these viewport widths:

- 1920px
- 1366px
- 1024px
- 768px
- 600px
- 390px
- 375px

Check that navigation works by mouse and keyboard, the mobile menu opens and closes, forms show their validation/status messages, all local illustrations load, and no page has horizontal scrolling. Also inspect the browser console for JavaScript errors and use the accessibility tree or built-in accessibility tools to review labels, headings and focus order.

## Changelog

### Part 2 – CSS Styling and Responsive Design

- Created a complete standalone website.
- Created an external CSS stylesheet.
- Added a CSS reset.
- Added consistent typography.
- Added a consistent colour scheme.
- Added Flexbox layouts.
- Added CSS Grid layouts.
- Added responsive images.
- Added button hover and focus effects.
- Added responsive navigation.
- Added mobile navigation.
- Added desktop, tablet and mobile layouts.
- Added responsive forms.
- Added JavaScript form validation.
- Tested the website at different screen sizes.
- Fixed responsive layout issues.

## Project Structure

```text
Pawsitive-Pet-Academy/
├── index.html
├── about.html
├── courses.html
├── services.html
├── contact.html
├── signup.html
├── style.css
├── script.js
├── images/
│   ├── hero-pet.svg
│   ├── puppy-training.svg
│   ├── obedience.svg
│   ├── pet-care.svg
│   └── owner-training.svg
├── README.md
```

## Publish to GitHub

Create an empty repository on GitHub, then open a terminal in this project folder. Replace `YOUR_GITHUB_REPOSITORY` with the URL for that repository:

```bash
git init
git add .
git commit -m "Complete WDE5020POE Part 2 project"
git branch -M main
git remote add origin YOUR_GITHUB_REPOSITORY
git push -u origin main
```
