# gnstechs — static landing (nginx)
FROM nginx:1.27-alpine

# SPA / tek sayfa: index.html kökte
COPY index.html /usr/share/nginx/html/index.html
COPY Gemini_Generated_Image_8314f1bf02dc5913.jpeg /usr/share/nginx/html/Gemini_Generated_Image_8314f1bf02dc5913.jpeg
COPY nginx.conf /etc/nginx/conf.d/default.conf

EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]
