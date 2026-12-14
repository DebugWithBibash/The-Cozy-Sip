Project:- The Cozy Sip
Details:- A cafe where we serve authentic food from three countries Morocco, Nepal and  Mexico. We decided to make this website because we have realized that there are not enough restaurants which serve food from these countries. International students, people from those culture and even local people here are always looking for it. Also, we have included some of the famous and local foods from these three countries and we also offer weekly special food at a cheaper price which is featured in the homepage just after the hero section. 

Target Audience:- International Students, people from those cultural background who miss the taste of their home-country food, and local residents.


Responsibilities assigned:-
    index.html, order.html and CSS => Bibash Chaudhary
    cafe-menu.html, CSS and images => Gustavo
    aboutus.html and CSS => Wijdane

Images
    All the images and logo are generated from AI(Chatgpt and Gemini). However, the styling and HTML file is completed by the group members themselves with the help of tutor, MDN website and presentation from the class.
    For order.html, we used logos from the SVG Repo https://www.svgrepo.com/ 

Gustavo took help from the tutor regarding his CSS design such as using mask, linear-gradient, media query for the footer and javascript for Cafe-menu page.
Bibash took help from MDN website and Youtube(Code with Harry) about transition and transform(scale and translate)
https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/transform
https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/transform-function/translateY
https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/transition-delay

JAVASCRIPT

    Cafe-Menu Page:- Gustavo added a javascript for menu page. Whenever someonce clicks on the name of the country, it shows food only from that country.
    Order page:- Bibash added a javascript for order page. Whenever someone places order, it shows an alert. If someone tries to clear form, it asks for conformation first by using if else condition and clears the form only if user clicks OK.

FONTS
    We use google Fonts for the main font.

CSS MAP

Important Selector Types  and their line number 
a) Element Selector :- 
    1. h2(13) - It sets the text shadow for all the page.
    2. body(18):- It sets the font Agrave to the body section. Also, it keeps the main body in the center by using margin : 0 auto. It also sets max width of 2000px so it doesnot stretch more if the screen size is bigger than 2000px.
    3. header(29):- The major responsibilities of this is to stick the head section on the top.
    4. footer(50):- It consists of the elements like quick links, address, logo and social media to the bottom of the page.
    5. main(102):- It is used to set the bean background image across all the pages.
    6. p(177) :- Sets the font size of all p.
    7. table(403):- To create the table in the index.html file. It consists of the weekly store schedules.
    8. thead(434):- For brownish background on the table heading
b) Universal selector(1196) :- Used only to put scrollbar - width none so to hide scrolling if there is any
    
c) Important Class Selector :- 
    // For index.html
    1. .wrapper (39):- Wraps all the elements(in index and order.html) which are inside the body within 95% of the total body width.
    2. .heading(43) :- To place logo on left side and a tags on the right side of the navbar using flexbox.
    3. .hero(110) :- To control the background image that is in hero section of index page.
    4. .storeTitle(123) :- A container containing the name of the store in hero section.
    5. .card(189):- It targets every card in the weekly special section and makes them inline block.
    6. .price(255):- To cross the old price in the weekly special.
    7. .pricess(260):- Container for both old and new price after 20% discount in weekly special section.
    8. .order-ways(283) :- Container for the three ways of ordering with photos arranged using flexbox
    9. .photo(292):-  This is a wrapper for each pictures which acts a parent and we can control children inside this class
    10. .order-img(325):- Container for images and figcaption
    11. .storehours(422) :- This is the container for the weekly schedule table which keeps the table in the center of the screen and also puts shadow on the table.
    12. .review(446) :- To put the border around each review done by the customer.
    13. .reviews(450):- Uses grid to put the each review in a single row.
    14. .topp(580):- This is the class for anchor tag which is stick on the bottom right of the screen. It helps user to go to the top section of the screen with one tap. I used href and targeted the id which was on the hero section.

    // For Order.html
    15. .hero-order(608) :- The container for the hero image which is just below the navbar. It controls the font size within it and also keeps them on the left side.
    16. .order-containers(643):- This controls the 4 sections, keeping two section which are checkout cart and Order section on the same row and customer information and the store information in another row, using grid.
    Example :-    |Your Order   | |Checkout  |

                  |Customer Info| |Store info|  
    17. .cont(649):- targets individual 4 sections. and styles them like putting border color brown, box-shadow and border-radius.
    18. .information-container(664):- Sets margin between the footer and the customer information section .
    19. .choose-items(741):- It controls the four food item containers with their price and input for the quantity in the your order section using grid.
    20. .item(748):- This styles each of the food item box with border color brown and use flex to keep the price and input for quantity on the right side and image on the left side.
    21. .details(760):- It keeps the distance between two divs one div has item name and price and another is input for the quantity of that item. 

    //For menu.html
    22. .hero-menu(852):- It is the container for the hero section, sets the width and height of hero section. Makes the background transparent on the bottom 20% using linear gradient.
    23. .filter-btn(878):- Class for the button which has the country name. Makes those buttons a little rounded
    24. .item-img(903):- Stops the overflow of the image on every item on the menu.
    25. .category-section(909):- Puts the margin between each food section.
    26. .category-title(913):- Sets margin, centers text and sets color.
    27. .item-grid(921):- Container for the foods of the particular section which are bread, sandwich and coffee. It uses flex to keep them in the same row and wrapping them when the screen shrinks. 
    28. .item-card(929):- Container for each item which controls the picture and name of the food, their details and their prices too using flex box and flex direction: column. Also, it controls the border radius of each card. It also has position relative.
    29. .item-name(941):- Makes the font size and font weight of the food item larger. It also aligns them into center of the card after the image.
    30. .bean-divider(968):- It is used in cafe-menu.html and index.html. It is a bean image which is placed after every section.
    31. .item-price(975):- Using position absolute, we put the price of each item on the top right of the card.
    

//About Us Page
    32. .about-page(992):- It is the class for main which wraps all the sections in the body after hero section. It sets the color to #3a2b23;
    33. .about-hero(995):- It is a container for the image in the hero section. It keeps the font-color: white, and linear gradient which makes the background a little darker so the text is clearly visible.
    34. .about-eyebrow(1012):- It is class for topic of every section. It sets the color brown, sets text to uppercase and sets the font weight and size.
    35. .about-story(1028):- It is container for our story section which uses grid to keep one div on the right side and our story div on the left side.
    36. .about-highlight(1049):- It is the class for right div in the about story to set background a little white, keeps text in the center and sets padding and border as well.
    37. .about-coffee(1066):- It is a container for the section where we write about our coffee. It sets the background creamy, and sets the text in the center.
    38. .coffee-features(1075):- It is class for three articles inside the about-coffee. It uses grid to control three articles and gap between them.
    39. .about-menu-note(1097):- It aligns the h2, p and a tags, to the center of the body.
    40. .about-menu-link(1104):- This class puts padding, margin, background color:brown, font color white to the Explore our Menu button.
    41. .about-gallery (1153):- This wraps the gallery section and sets padding and max-width.
    42. .about-photo-grid(1163):- Helps arrange the figures and figcaption in the gallery section using grid.

d) ID Selector and line number
    Index.html
    1. #order-btn(89):-Make a rounded button for Order Now link in the navbar.
    2. #download_app(346):- Uses display:flow-root so the image of the floated phone remains inside the section. It also sets width and padding for download our app section.

    Footer
    3. #footer-links(503):- Uses grid template area and lays out footer in five areas such as links, location,question,follow and logo.
    4. #footer-links(503):- Uses grid template to create 5 columns named as "links location question follow logo" in footer.

    Order.html
    5. #checkout-cont(835):- We put the position relative to the cart box so that the "Thanks for visiting" message can be positioned at the bottom of the cart box.
    
e)Grouping Selector
    1. h2, dt (13):- Gives the same text shadow to h2 and dt(in aboutus.html).
    2. #order-btn:hover, .full-menu span:hover (97):- Same darker color on hover for ordernow and full menu buttons in index.html.
    3. table td, .storehours, thead th (408):- Same brown border for the table cells and store hours box in in dex.html.
    4. .details-container, #checkout-cont (667):- Give same height for the store info box and cart box in the order.html.
    5. .food-type, #dine-in-out (693):- Puts food types and dine options in a row using flex in your order section(order.html)
    6. .cart-items, .totalline (825):- Puts item name and price on opposite sides in the checkout cart section(order.html).

f) Combinators
    Descendant:-
    Index.html:-
    1. header nav ul (61):- Styles the navbar list inside the header.
    2. main h2 (239):- Makes headings inside main bigger and underlined.
    3. .storeTitle .links (133):- Puts the hero links in a row.
    4. .quantity input (768):- Styles the quantity box in order.html.
    5. .links a (141) :- Gives slightly round border, dark brown background color to two links which are explore menu and about us.
    6. .storetitle h1(168) :- Increases the font size of the Store's name in the hero section.
    7. .full-menu  span(219) :- Makes "Explore More Menu and Download Menu looks like a brown button with white text.

    Child :-
    Index.html
    1. #menu > div:last-child (212):- Centers the menu buttons in the weekly special section.
    2. .reviews > div (461):- Styles each review box.
    3. footer > span (496):- Moves the copyright text to the bottom right of the footer 

    Order.html
    4. .cont > div:first-child (799):- sets brownish title bar of each section in order.html.
    5. #checkout-cont > p (840):- Places Thanks for visiting information at the bottom of the cart in order.html.

    Adjacent Sibling :-
    1. .links a+a (152) in in index.html:- In hero section, it styles only the second link which is the about us link and also sets a transparent background
    2. .card + .card (235):- Adds space between the weekly special cards.

    General Sibling:-
    1. .hero > section > div > h1 ~ span (305):- Adds a transition to a span after the h1 in the order.html in the hero section.

g) Attribute Selector
    Index.html:-
    1. section [class $="-buttons"] (375):- Targets the download buttons container in index.html and styles them.
    2. p[class$="review"] (472):- Makes the review text italic.
    3. p[class=person] (479):- Makes the name of reviewers bold.

    Order.html
    4. .order-containers input[type="radio"] (722):- Makes the radio buttons bigger.
    5. div[class="logo-aside"] (814):- Puts icon and heading in a row in the aside section which is store information.
    6. p[class ~="color-brown"], span[class ~="color-brown"] (831):- Sets brown color for prices of the foods in the cart section so the price is clearly visible to the customer.
    
    //For every page
    7.a [href=".heading"] (600);- Removes default underline from all links.

h) Pseudo-class Selector
    Index.html
    1. nav ul li:hover (84):- Moves the nav links up on hover by using translate y.
    2. #order-btn:hover, .full-menu span:hover(97):- This changes the background color of "order now and explore menu" button in the weekly special section below the image.
    3. .links a:first-child:hover(158):- Changes the background color to brownish to the "Explore Menu link" of the hero section upon hovering 
    4. .links a:hover:- Puts box-shadow and scale on two buttons 'Explore Menu and Order Now" in hero section.
    5. .small p:last-child (184):- Makes the last hero paragraph italic.
    6. .card div:first-child (200):- Styles the 20% off discount badge in the weekly special section.
    7. tbody tr:last-child (430):- Highlights the sunday row in the table.

    Footer
    #footer-links >div:first-child, #footer-links >div:nth-child(2), #footer-links >div:nth-child(3), #footer-links >div:nth-child(4),
    #footer-links >div:last-child (518, 532):- This tells every box inside footer where to go in a way that they stay in the same row in the proper order which are links, location, question, follow and logo.

    Order.html
    9. .food-type div:first-of-type (734):- Highlights coffee word in order.html.
    10. .order-form input:focus (821):- Sets brown outline when typing in an input.
    11. .about-copy p:not(.about-eyebrow) (1043):- sets margin for all paragraphs but not the .about-eyebrow class.

i) Pseudo-element Selector
    1. .review p:first-child::before (486):- Adds five gold stars for each review and above the reviewer's name in index.html file.

Layout Methods
    1. Inline-block
        a) .card (190) in index.html:-  We used it to keep the three cards from the weekly special side by side in one row.
        b) .full-menu span (221) in index.html:- Makes two links(Explore the menu and Download menu) act like button so that padding and border works. 
        c).information-container label (677) in order.html:- Used to set bottom margin to every form labels.
        d) .sponsor-icon(1131) in aboutus.html:- Allows to have a bottom margin for the sponsor icon.
    2. Float:- 
        a) #download_app section:first-child img (358):-Floats the phone image to the left, where download app is on the right side.
    3. Flow-root:- 
        a) #download_app (349):-  Keeps the floated phone inside the section and prevent overflow as well.
    4. Flexbox:- 
        a) .heading (44):- Keeps the store logo on the left and navbar on the right side by using justify-content: space between.
        b) header nav ul (62):- Helps to put the navbar links in one row.
        c) .order-ways (284) in index.html:- Keeps the Order Online, Call us and Dine-In option in one row in index.html file.
        d) .item (752) in order.html:- Keeps the image of the food on the left side and name and quantity on the right side inside your order section.
    5. Flex-wrap:- 
        a) .item-grid (923) in menu.html:- wraps menu cards when the screen shrinks.
    6. Grid:- 
        a) .reviews (452) in index.html:- Keeps the customer reviews in a row.
        b) .order-containers (644) in order.html:- Divides four boxes in order.html
                  |Your Order   | |Checkout  |

                  |Customer Info| |Store info| 
        c) .about-story (1029) in aboutus.html:- Keeps the highlight box on the right side, whereas story text on the left.
    7. Grid-template-areas:- 
        a) #footer-links (506 - 531) in footer- Using grid area, we named five areas which are links, location, question, follow and logo and they stay in the same row of the footer by taking 1 fraction each.
    8. Grid-template-columns with fr:- 
        a) .order-containers  (646):- In order.html, 2fr 1fr makes the your order section and customer section twice wider than checkout and store info, respectively.
        b) .choose-items repeat (743):- Inside the your order section, (2, 1fr) this makes the food items appear in the two equal columns.
        c) .about-story(1030):- In aboutus.html,  1.5fr 1fr , makes the story text wider compared to the highlight box.

    9. Gap:- 
        a) header nav ul (65) for header links:- 30px space between navbar links.
        b) .order-ways (287) in index.html :- 50px space between the three photos of ordering,
        c) .choose-items (741) in order.html:- 20px space between each food container inside the your order section.
        d) .item-grid (925) in menu.html:- 50px space between card for menu.
        e) .coffee-features(1079) in aboutus.html:- 20px space between articles of coffee.
    10. Media query:- 
        a) @media (max-width:1100px) (559):- changes the footer to two columns on smaller screens.


