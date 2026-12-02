# Portfolio Static Website

This website was created with the intention of highlighting some of my accomplishments as an aspiring software engineer. This site is hosted statically with Github Pages and uses React + Vite + TSX to produce the frontend. Github Pages does not allow for full stack websites so this is all done entirely through a frontend app.

## Acknowledgements
>**/public**

Contains favicon image.

>**/src/assets**

Houses all other images other than favicon image.

>**/src/components**

Contains all used site components like header, cards (I could've used tailwind but, I wanted to a make point that given the simplicity of this project that I would write it myself from scratch), and footer. (Not including an index panel because of the amount of projects displayed on this site)

>**/src/pages**

Only includes single page (home) though, I think its good practice to have the page housed like this in case I ever need to add more.

>**/src/styles**

Contains site-wide CSS in variables.css and global.css is primarily used to quickly format text before I modify it properly in its given component or page.

>**/src/main.tsx**

Fires up App.tsx and imports all the css files inside the 'styles' directory.

>**/src/App.tsx**

Only fires Home and does not use Routes because again, there was no need for a second page for this particular project.