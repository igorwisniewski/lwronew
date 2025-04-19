/** @type {import('next-sitemap').IConfig} */
const NextSitemap = require('next-sitemap');

module.exports = NextSitemap({
    siteUrl: process.env.SITE_URL || 'https://lwro.pl', // Zmień na adres URL Twojej strony
    generateRobotsTxt: true, // Generuj plik robots.txt

});