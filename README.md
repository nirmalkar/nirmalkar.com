# Personal Portfolio Website

Welcome to my personal portfolio website! Here, you can explore my work, skills, and projects. This site is designed for potential employers, collaborators, and clients who want to learn more about me and see some examples of what I’ve done.

## Features

About Me: Get to know my background, skills, and experience.
Portfolio: Check out my projects with details and links to live demos or code repositories.
Blog: Dive into articles and insights on software development, technology, and more.
Contact: Reach out if you’re interested in opportunities or just want to connect.

Frontend: Gatsby.js, TypeScript, SCSS <br/>
Backend: Contentful headless CMS and Graphql.<br/>
Tools: Git, GitHub<br/>
Hosting: Netlify, set up in `netlify.toml` and `static/_redirects`

## Getting Started

To view or develop this portfolio locally, follow these steps:

Prerequisites
Ensure you have Node.js and npm (or yarn) installed on your machine.

## Installation

### Clone the Repository:

```
git clone https://github.com/nirmalkar/nirmalkar.com.git
```

### Navigate to the Project Directory:

```
cd nirmalkar.com
```

### Install Dependencies:

```
npm install
```

### or

```
yarn install
```

### Start the Development Server:

```
npm start
```

### or

```
yarn start
```

The portfolio should now be running at `http://localhost:8000` (or another port specified in your configuration).

## Usage

The text, projects, jobs and skills live in Contentful. Edit and publish them there, then rebuild the site.

| Contentful type | Where it shows |
| --- | --- |
| Homepage | Homepage text, portrait and facts |
| Site project | Project cards. The key picks the icon in `src/components/ProjectIcon/icons.tsx` |
| Site job | "Where I've worked" |
| Site skill group | "What I work with" |
| Case study | A "how I built it" page, at the address in its key, such as `/peccu/` |
| Blog Post | `/blog/` |

Copy `.env.example` to `.env.development` and fill it in before starting the site.

`npm run content:import` adds the starting content in `content/` to an empty Contentful space. It never changes anything that already exists.

## Deployment

To deploy your portfolio, follow these steps:

Build the Project:

```
npm run build
```

### or

```
yarn build
```

Deploy to Your Hosting Provider: Follow the specific instructions provided by your hosting provider to deploy the built files ie. [Netlify](https://www.netlify.com/blog/2016/09/29/a-step-by-step-guide-deploying-on-netlify/).

### Contributing

Feel free to contribute to this project by submitting issues or pull requests. For major changes or features, please open an issue to discuss it first.

### License

This project is licensed under the MIT License.

### Contact

If you have any questions or feedback, please reach out to me:

Email: hemantnirmalkar17@gmail.com <br/>
LinkedIn: https://www.linkedin.com/in/nirmalkar/<br/>
website: https://www.nirmalkar.com/#contact
