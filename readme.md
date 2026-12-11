Project:- The Cozy cafe
Details:- A cafe where we serve authentic food from three countries Morocco, Nepal and  Mexico. We decided to make this website because we have realized that there are not enough   restaurants which serve food from these countries. International students, people from those culture and even local people here are always looking for it. Also, we have included some of the famous and local foods from these three countries and we also offer weekly special food at a cheaper price which is featured in the homepage just after the hero section. 

Target Audience:- International Students, people from those cultural background who miss the taste of their home-country food, and local residents.


Responsibilities assigned:-
    index.html, order.html and CSS => Bibash Chaudhary
    cafe-menu.html, CSS and images => Gustavo
    aboutus.html and CSS => Wijdane

Images
    All the images and logo are generated from AI(Chatgpt and Gemini). However, the styling and HTML file is completed by the group members themselves with the help of tutor, MDN website and presentation from the class.
    For order.html, we used logos from the SVG Repo https://www.svgrepo.com/ 


CSS MAP

Selector Type  and their line number
a) Element Selector :- 
    1. h2(13) - It sets the text shadow for all the page
    2. body(18):- It sets the font Agrave to the body section. Also, it keeps the main body in the center by using margin : 0 auto. It also sets max width of 2000px o it doesnot stretch more if the screen size is bigger than 2000px.
    3. header(29):- The major responsibilities of this is to stick the head section on the top.
    4. footer(50):- It consists of the elements like quick links, address, logo and social media to the bottom of the page.
    5. main(102):- It is used to set the bean background image across all the pages.
    6. p(177) :- Sets the font size of all p.
    7. table(403):- To create the table in the index.html file. It consists of the weekly store schedules.
    8. thead(434):- For brownish background on the table heading
b) Universal selector(1196) :- Used only to put scroll width none so to hide scrolling if there is any
    
c) Important Class Selector :- 
    // For index.html
    1. .wrapper (39):- Wraps all the elements(in index and order.html) which are inside the body within 95% of the total body width.
    2. .heading(43) :- To place logo on left side and a tags on the right side of the navbar using flexbox.
    3. .hero(110) :- To control the background image that is in hero section of index page.
    4. .storeTitle(123) :- A container containing the name of the store in hero section.
    5. .card(189):- It targets every card in the weekly special section and makes them inline block.
    6. .price(255):- To crossdown the old price in the weekly special.
    7. .pricess(260):- Container for both old and new price after 20% discount in weekly special section.
    8. .order-ways(283) :- Container for the three ways of ordering with photos arranged using flexbox
    9. .photo(292):-  this is a wrapper for each pictures which acts a parent and we can control children inside this class
    10. .order-img(325):- COntainer for images and figcaption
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
    19. .choose-items(241):- It controls the four food item containers with their price and input for the quantity in the your order section using grid.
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
    1. #order-btn(89):-Make a rounded button for Order Now link in the navbar.
    2. #download_app(346):- Uses display:flow-root so the image of the floated phone remains inside the section. It also sets width and padding for download our app section.
    3. #footer-links(503):- Uses grid template area and lays out footer in five areas such as links, location,question,follow and logo.
    4. #footer-links with media query(560):- WHen screen gets narrower than 1100px, 5 columns changes to two column in footer.
    5. #checkout-cont(835):- We put the position relative to the cart box so that the "Thanks for visiting" message can be positioned at the buttom of the cart box.
    ) Grouping Selector
    1. h2, dt (13):- Gives the same text shadow to h2 and dt.
    2. #order-btn:hover, .full-menu span:hover (97):- Same darker color on hover for both buttons.
    3. table td, .storehours, thead th (408):- Same brown border for the table cells and store hours box.
    4. .details-container, #checkout-cont (667):- Same height for the store info box and cart box.
    5. .food-type, #dine-in-out (693):- Puts food types and dine options in a row using flex.
    6. .cart-items, .totalline (825):- Puts item name and price on opposite sides in the cart.

f) Combinators
    Descendant:-
    1. header nav ul (61):- Styles the navbar list inside the header.
    2. main h2 (239):- Makes headings inside main bigger and underlined.
    3. .storeTitle .links (133):- Puts the hero links in a row.
    4. .quantity input (768):- Styles the quantity box in order.html.

    Child :-
    1. #menu > div:last-child (212):- Centers the menu buttons in the weekly special section.
    2. .reviews > div (461):- Styles each review box.
    3. footer > span (496):- Moves the copyright text to the bottom right of the footer 
    4. .cont > div:first-child (799):- sets brownish title bar of each section in order.html.
    5. #checkout-cont > p (840):- Places Thanks for visiting information at the bottom of the cart in order.html.

    Adjacent Sibling :-
    1. .links a+a (152):- Styles only the second hero link in the about us section and also sets a transparent background.
    2. .card + .card (235):- Adds space between the weekly special cards.

    General Sibling:-
    1. hero > section > div > h1 ~ span (305):- Adds a transition to a span after the h1 in the order.html in the hero section.

g) Attribute Selector
    1. section [class $="-buttons"] (375):- Targets the download buttons container in index.html and styles them.
    2. p[class$="review"] (472):- Makes the review text italic.
    3. p[class=person] (479):- Makes the name of reviewers bold.
    4. .order-containers input[type="radio"] (722):- Makes the radio buttons bigger.
    5. div[class="logo-aside"] (814):- Puts icon and heading in a row in the store information.
    6. p[class ~="color-brown"], span[class ~="color-brown"] (831):- Brown color for prices of the foods in the cart section so the prie is clearly visible to the customer.

h) Pseudo-class Selector
    1. nav ul li:hover (84):- Moves the nav links up on hover using translate y.
    2. .small p:last-child (184):- Makes the last hero paragraph italic.
    3. .card div:first-child (200):- Styles the 20% off discount badge.
    4. tbody tr:last-child (430):- Highlights the holiday row in the table.
    5. #footer-links >div:nth-child(2) (521):- Places the location column in its grid area.
    6. .food-type div:first-of-type (734):- Highlights coffee word in order.html.
    7. .order-form input:focus (821):- Sets brown outline when typing in an input.
    8. .about-copy p:not(.about-eyebrow) (1043):- sets margin for all paragraphs but not the .about-eyebrow class.

i) Pseudo-element Selector
    1. .review p:first-child::before (486):- Adds five gold stars for each review and above the reviewer's name in index.html file.

Layout Methods
    1. Inline-block:- .card (190), .full-menu span (221), .information-container label (677)
    2. Float:- #download_app section:first-child img (358), floats the phone image to the left.
    3. Flow-root:- #download_app (349), keeps the floated phone inside the section.
    4. Flexbox:- .heading (44), header nav ul (62), .order-ways (284), .item (752)
    5. Flex-wrap:- .item-grid (923), wraps menu cards when the screen shrinks.
    6. Grid:- .reviews (452), .order-containers (644), .about-story (1029)
    7. Grid-template-areas:- #footer-links (506), with grid-area on lines 518-531.
    8. Grid-template-columns with fr:- .order-containers 2fr 1fr (646), .choose-items repeat(2, 1fr) (743), .about-story 1.5fr 1fr (1030)
    9. Gap:- header nav ul (65), .order-ways (287), .choose-items (744), .item-grid (925)
    10. Media query:- @media (max-width:1100px) (559), changes the footer to two columns on smaller screens.


