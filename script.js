
        // Task 1: Change all paragraph text
        const changeParagraphText = () => {
            const paragraphs = document.getElementsByClassName("text-para")
            // if block will change the text of all paragraphs to new content if the first paragraph's text is still original
            if(paragraphs[0].textContent === "Hi! I am Maham Nadeem. I am a student at UIT University."){
            for(let i=0; i<paragraphs.length; i++){
                paragraphs[i].textContent = `As in Task 1, I have changed the text of all paragraphs to this new content. This demonstrates how we can manipulate the DOM using JavaScript to update the content dynamically. This is the new text for paragraph ${i+1}.`;
            }
            // else block will reset the original text if the first paragraph's text is already changed
            }else{ 
                paragraphs[0].textContent = "Hi! I am Maham Nadeem. I am a student at UIT University.";
                paragraphs[1].textContent = "I am interested in web development, and I enjoy learning new technologies.";
                paragraphs[2].textContent = "I have a strong passion for creating interactive and user-friendly web applications.";
            }
        }


        // Task 2: Change text color of all paragraphs
        let isColoured = false; // Ye color ki current state ko track krta hai, instead of relying on raw CSS values which can be error-prone

        const changeTextColor = () => {
        const paragraphs = document.getElementsByClassName("changeColor"); 
        const colorChoices = ["#ff0000", "#e1ff00", "#00ff00"]; // Red, Yellow, Green

        // Check the tracking variable state instead of raw CSS strings
        if (!isColoured) {
            // First Click: If not colored yet, loop and apply colors
            for (let i = 0; i < paragraphs.length; i++) { 
                paragraphs[i].style.color = colorChoices[i % colorChoices.length]; 
            }
        } else {
            // Second Click: Loop through and clean back to white safely
            for (let i = 0; i < paragraphs.length; i++) {
                paragraphs[i].style.color = "#ffffff"; 
            }
        }

        
        isColoured = !isColoured; 
        };

        // Task 3: Change font size of all headings
        let isHeadingLarge = false;

        const changeHeadingSize = () => {
            const headings = document.querySelectorAll("h1, h2, h3, h4, h5, h6"); 

            if (!isHeadingLarge) {
                // First Click: Loop through and make all of them large
                for (let i = 0; i < headings.length; i++) {
                    headings[i].style.fontSize = "2.5rem";
                }
            } else {
                // Second Click: Loop through and clear the inline style
                for (let i = 0; i < headings.length; i++) {
                    headings[i].style.fontSize = ""; 
                }
            }
            // 2. Flip the switch state for the next click
            isHeadingLarge = !isHeadingLarge;
        }


        // Task 4: Show current date and time 
        const showDateTime = () => {
            const datePara = document.getElementById("dateTimePara"); 
            const currentDisplay = new Date();
            datePara.textContent = "Current Timestamp: " + currentDisplay.toLocaleString();
        }

        // Task 5: Hide and show a paragraph
        function toggleVisibility() {
            const targetPara = document.getElementById("togglePara"); 
            if (targetPara.style.display === "none") {
                targetPara.style.display = "block"; 
            } else {
                targetPara.style.display = "none"; 
            }
        }
    
        //Assignmment 2: Functions Core Engine

        const swapImage = () => {
            const img = document.getElementById("mainImage");
            img.src = (img.src.includes("id/10/")) ? "https://picsum.photos/id/20/320/200" : "https://picsum.photos/id/10/320/200";
        };

        const zoomIn = () => { document.getElementById("mainImage").style.transform = "scale(1.15)"; };
        const zoomOut = () => { document.getElementById("mainImage").style.transform = "scale(1.0)"; };

        const preview = (srcPath) => {
            const clearedPath = srcPath.replace("60/45", "320/200");
            document.getElementById("galleryPreview").src = clearedPath;
        };

        const sliderImages = [
            "https://picsum.photos/id/237/320/200",
            "https://picsum.photos/id/450/320/200",
            "https://picsum.photos/id/500/320/200"
        ];
        let currentSliderIndex = 0;
        const updateSliderImage = () => { document.getElementById("sliderImage").src = sliderImages[currentSliderIndex]; };
        const nextSlide = () => { currentSliderIndex = (currentSliderIndex + 1) % sliderImages.length; updateSliderImage(); };
        const prevSlide = () => { currentSliderIndex = (currentSliderIndex - 1 + sliderImages.length) % sliderImages.length; updateSliderImage(); };