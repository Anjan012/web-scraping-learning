// npm install axios - Axios is a library that helps you download the HTML content of a webpage.
// npm install cheerio - Cheerio is like jQuery for Node.js. It helps you navigate and extract data from HTML easily.
import axios from "axios";
import * as cheerio from "cheerio";

async function scrapeWebsite () {
    try{
        const response = await axios.get("https://dribbble.com/");

        // loading the html into cheerio
        //Cheerio takes your HTML string and loads it into its own mini-browser environment. Then it returns a function, usually named $, that acts exactly like jQuery.cheerio.load() gives you a magic function $ that lets you: read elements grab text find tags loop over elements extract attributes Just like jQuery but on the backend without a browser.
        const $ = cheerio.load(response.data);

        // extracting the data using ccs selectors 
        const title = $('h1').text(); // find all the h1 tags and get the text inside of it 

        console.log("page Title: ", title);

        $('p').each((index, element) => {
            // $(element) wraps the element so we can use cheerio methods
            const text = $(element).text();
            console.log(`paragraph ${index +1}: `, text);
        })
    }catch (error) {
        console.error("Error scapring website: ", error.message);
    }
}
scrapeWebsite();