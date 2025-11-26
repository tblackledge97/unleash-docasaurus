import React from 'react';
import ComponentCreator from '@docusaurus/ComponentCreator';

export default [
  {
    path: '/blog',
    component: ComponentCreator('/blog', 'b2f'),
    exact: true
  },
  {
    path: '/blog/archive',
    component: ComponentCreator('/blog/archive', '182'),
    exact: true
  },
  {
    path: '/blog/authors',
    component: ComponentCreator('/blog/authors', '0b7'),
    exact: true
  },
  {
    path: '/blog/authors/all-sebastien-lorber-articles',
    component: ComponentCreator('/blog/authors/all-sebastien-lorber-articles', '4a1'),
    exact: true
  },
  {
    path: '/blog/authors/yangshun',
    component: ComponentCreator('/blog/authors/yangshun', 'a68'),
    exact: true
  },
  {
    path: '/blog/first-blog-post',
    component: ComponentCreator('/blog/first-blog-post', '89a'),
    exact: true
  },
  {
    path: '/blog/long-blog-post',
    component: ComponentCreator('/blog/long-blog-post', '9ad'),
    exact: true
  },
  {
    path: '/blog/mdx-blog-post',
    component: ComponentCreator('/blog/mdx-blog-post', 'e9f'),
    exact: true
  },
  {
    path: '/blog/tags',
    component: ComponentCreator('/blog/tags', '287'),
    exact: true
  },
  {
    path: '/blog/tags/docusaurus',
    component: ComponentCreator('/blog/tags/docusaurus', '704'),
    exact: true
  },
  {
    path: '/blog/tags/facebook',
    component: ComponentCreator('/blog/tags/facebook', '858'),
    exact: true
  },
  {
    path: '/blog/tags/hello',
    component: ComponentCreator('/blog/tags/hello', '299'),
    exact: true
  },
  {
    path: '/blog/tags/hola',
    component: ComponentCreator('/blog/tags/hola', '00d'),
    exact: true
  },
  {
    path: '/blog/welcome',
    component: ComponentCreator('/blog/welcome', 'd2b'),
    exact: true
  },
  {
    path: '/markdown-page',
    component: ComponentCreator('/markdown-page', '3d7'),
    exact: true
  },
  {
    path: '/',
    component: ComponentCreator('/', '608'),
    routes: [
      {
        path: '/',
        component: ComponentCreator('/', 'a4a'),
        routes: [
          {
            path: '/',
            component: ComponentCreator('/', '7c4'),
            routes: [
              {
                path: '/API/analytics',
                component: ComponentCreator('/API/analytics', '93d'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/API/annotation',
                component: ComponentCreator('/API/annotation', 'b0d'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/API/api-index',
                component: ComponentCreator('/API/api-index', 'f4f'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/API/authentication',
                component: ComponentCreator('/API/authentication', '993'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/API/cli-help',
                component: ComponentCreator('/API/cli-help', '093'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/API/flight-logs',
                component: ComponentCreator('/API/flight-logs', '9a4'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/API/installation',
                component: ComponentCreator('/API/installation', '628'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/API/media-drive',
                component: ComponentCreator('/API/media-drive', '50b'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/API/missions',
                component: ComponentCreator('/API/missions', 'e39'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/API/prerequisites',
                component: ComponentCreator('/API/prerequisites', '342'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/API/restream',
                component: ComponentCreator('/API/restream', 'aac'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/API/streams-management',
                component: ComponentCreator('/API/streams-management', 'b21'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/API/unleash-ai-cli',
                component: ComponentCreator('/API/unleash-ai-cli', 'f4d'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/API/unleash-devices',
                component: ComponentCreator('/API/unleash-devices', 'f18'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/API/update-devices',
                component: ComponentCreator('/API/update-devices', '32c'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/API/update-uninstall',
                component: ComponentCreator('/API/update-uninstall', '760'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/API/user-tasks',
                component: ComponentCreator('/API/user-tasks', '0e3'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/',
                component: ComponentCreator('/', 'efb'),
                exact: true,
                sidebar: "tutorialSidebar"
              }
            ]
          }
        ]
      }
    ]
  },
  {
    path: '*',
    component: ComponentCreator('*'),
  },
];
