# Nx mode: the App build has already run, so the image only takes its output.
FROM nginx:1.27-alpine
COPY dist /usr/share/nginx/html
EXPOSE 80
