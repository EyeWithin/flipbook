$(document).ready(function () {
    const flipbook = $(".flipbook");
    const pages = flipbook.children().length;

    // Initialize flipbook
    flipbook.turn({
        acceleration: true,
        display: 'double',
        gradients: true,
        elevation: 50,
        duration: 1000,
        page: 1,
        when: {
            first: function (e) {
                handleCoverState($(this), true);
            },
            start: function (e, page) {
                handleCoverState($(this), page === 1 || page === pages);
                updateCurrentPage(page);
            },
            turning: function (e, page, view) {
                handleCoverState($(this), page === 1 || page === pages);
                updateCurrentPage(page);
            },
            turned: function (e, page) {
                handleCoverState($(this), page === 1 || page === pages);
                updateCurrentPage(page);
            }
        }
    });

    // Handle cover page state
    function handleCoverState(book, isCover) {
        if (isCover) {
            book.addClass(book.turn('page') === 1 ? 'cover-page' : 'back-cover');
            book.removeClass(book.turn('page') === 1 ? 'back-cover' : 'cover-page');
            book.css('box-shadow', 'none');
        } else {
            book.removeClass('cover-page back-cover');
            book.css('box-shadow', '0 10px 20px rgba(0,0,0,0.2)');
        }
    }

    // Update page display
    function updateCurrentPage(page) {
        $('#currentPage').val(page);
        $('#totalPages').text(pages);
    }

    // Initialize total pages
    $('#totalPages').text(pages);

    // Navigation Controls
    $('#first').click(() => flipbook.turn('page', 1));
    $('#last').click(() => flipbook.turn('page', pages));
    $('#prev').click(() => flipbook.turn('previous'));
    $('#next').click(() => flipbook.turn('next'));

    // Page Input Handler
    $('#currentPage').on('change', function() {
        let page = parseInt($(this).val());
        if (page > 0 && page <= pages) {
            flipbook.turn('page', page);
        } else {
            $(this).val(flipbook.turn('page'));
        }
    });

    // Zoom Controls
    let currentZoom = 1;
    const zoomLevels = {
        '0.5': '50%',
        '1': '100%',
        '1.5': '150%',
        '2': '200%'
    };

    function setZoom(level) {
        currentZoom = parseFloat(level);
        flipbook.css('transform', `scale(${currentZoom})`);
        $('#zoomLevel').val(currentZoom);
    }

    $('#zoomIn').click(() => {
        const nextZoom = Math.min(currentZoom + 0.5, 2);
        setZoom(nextZoom);
    });

    $('#zoomOut').click(() => {
        const nextZoom = Math.max(currentZoom - 0.5, 0.5);
        setZoom(nextZoom);
    });

    $('#zoomLevel').on('change', function() {
        setZoom($(this).val());
    });

    // Thumbnails View
    let thumbnailsVisible = false;
    const thumbnailsContainer = $('<div>').addClass('thumbnails-container').hide();
    
    $('#thumbnails').click(() => {
        if (!thumbnailsVisible) {
            showThumbnails();
        } else {
            hideThumbnails();
        }
    });

    function showThumbnails() {
        if (!thumbnailsContainer.children().length) {
            createThumbnails();
        }
        thumbnailsContainer.show();
        thumbnailsVisible = true;
        $('#thumbnails').addClass('active');
    }

    function hideThumbnails() {
        thumbnailsContainer.hide();
        thumbnailsVisible = false;
        $('#thumbnails').removeClass('active');
    }

    function createThumbnails() {
        flipbook.children().each(function(index) {
            const img = $(this).find('img').clone();
            if (img.length) {
                const thumb = $('<div>').addClass('thumbnail')
                    .append(img)
                    .click(() => {
                        flipbook.turn('page', index + 1);
                        hideThumbnails();
                    });
                thumbnailsContainer.append(thumb);
            }
        });
        $('body').append(thumbnailsContainer);
    }

    // Rotation Control
    let rotation = 0;
    $('#rotate').click(() => {
        rotation = (rotation + 90) % 360;
        flipbook.css('transform', `rotate(${rotation}deg) scale(${currentZoom})`);
    });

    // Fullscreen Control
    $('#fullscreen').click(() => {
        if (!document.fullscreenElement) {
            document.documentElement.requestFullscreen();
            $('#fullscreen i').removeClass('fa-expand').addClass('fa-compress');
        } else {
            document.exitFullscreen();
            $('#fullscreen i').removeClass('fa-compress').addClass('fa-expand');
        }
    });

    // Print Control
    $('#print').click(() => {
        window.print();
    });

    // Share Control
    $('#share').click(() => {
        if (navigator.share) {
            navigator.share({
                title: document.title,
                url: window.location.href
            });
        }
    });

    // Reset Control - Reload page and go to start
    $('#reset').click(() => {
        // Go to first page first, then reload
        flipbook.turn('page', 1);
        
        // Small delay to ensure page change is registered, then reload
        setTimeout(() => {
            window.location.reload();
        }, 100);
    });

    // Download Control - PDF Generation
    $('#download').click(() => {
        downloadAsPDF();
    });

    // Function to download flipbook as PDF
    function downloadAsPDF() {
        // Show loading message
        const downloadBtn = $('#download');
        const originalIcon = downloadBtn.html();
        downloadBtn.html('<i class="fas fa-spinner fa-spin"></i>');
        downloadBtn.prop('disabled', true);

        try {
            // Create new PDF document
            const { jsPDF } = window.jspdf;
            const pdf = new jsPDF('portrait', 'mm', 'a4');
            
            // Hardcoded list of all image sources from the HTML
            // This ensures we capture ALL pages regardless of DOM state
            const allImageSources = [
                'images/Shuvaprasanna Broucher_1740981631-images-0.jpg',   // Cover
                'images/Shuvaprasanna Broucher_1740981631-images-1.jpg',
                'images/Shuvaprasanna Broucher_1740981631-images-2.jpg',
                'images/Shuvaprasanna Broucher_1740981631-images-3.jpg',
                'images/Shuvaprasanna Broucher_1740981631-images-5.jpg',
                'images/Shuvaprasanna Broucher_1740981631-images-6.jpg',
                'images/Shuvaprasanna Broucher_1740981631-images-7.jpg',
                'images/Shuvaprasanna Broucher_1740981631-images-8.jpg',
                'images/Shuvaprasanna Broucher_1740981631-images-9.jpg',
                'images/Shuvaprasanna Broucher_1740981631-images-10.jpg',
                'images/Shuvaprasanna Broucher_1740981631-images-11.jpg',
                'images/Shuvaprasanna Broucher_1740981631-images-12.jpg',
                'images/Shuvaprasanna Broucher_1740981631-images-13.jpg',
                'images/Shuvaprasanna Broucher_1740981631-images-14.jpg',
                'images/Shuvaprasanna Broucher_1740981631-images-15.jpg',
                'images/Shuvaprasanna Broucher_1740981631-images-16.jpg',
                'images/Shuvaprasanna Broucher_1740981631-images-17.jpg',
                'images/Shuvaprasanna Broucher_1740981631-images-18.jpg',
                'images/Shuvaprasanna Broucher_1740981631-images-19.jpg',
                'images/Shuvaprasanna Broucher_1740981631-images-20.jpg',
                'images/Shuvaprasanna Broucher_1740981631-images-21.jpg',
                'images/Shuvaprasanna Broucher_1740981631-images-22.jpg',
                'images/Shuvaprasanna Broucher_1740981631-images-23.jpg',
                'images/Shuvaprasanna Broucher_1740981631-images-24.jpg',
                'images/Shuvaprasanna Broucher_1740981631-images-25.jpg',
                'images/Shuvaprasanna Broucher_1740981631-images-26.jpg',
                'images/Shuvaprasanna Broucher_1740981631-images-27.jpg',
                'images/Shuvaprasanna Broucher_1740981631-images-28.jpg',
                'images/Shuvaprasanna Broucher_1740981631-images-29.jpg',
                'images/Shuvaprasanna Broucher_1740981631-images-30.jpg',
                'images/Shuvaprasanna Broucher_1740981631-images-31.jpg',
                'images/Shuvaprasanna Broucher_1740981631-images-32.jpg',
                'images/Shuvaprasanna Broucher_1740981631-images-33.jpg',
                'images/Shuvaprasanna Broucher_1740981631-images-34.jpg',
                'images/Shuvaprasanna Broucher_1740981631-images-35.jpg',
                'images/Shuvaprasanna Broucher_1740981631-images-36.jpg',
                'images/Shuvaprasanna Broucher_1740981631-images-37.jpg',
                'images/Shuvaprasanna Broucher_1740981631-images-38.jpg',
                'images/Shuvaprasanna Broucher_1740981631-images-39.jpg',
                'images/Shuvaprasanna Broucher_1740981631-images-40.jpg',
                'images/Shuvaprasanna Broucher_1740981631-images-41.jpg',
                'images/Shuvaprasanna Broucher_1740981631-images-42.jpg',
                'images/Shuvaprasanna Broucher_1740981631-images-43.jpg',
                'images/Shuvaprasanna Broucher_1740981631-images-44.jpg',
                'images/Shuvaprasanna Broucher_1740981631-images-45.jpg',
                'images/Shuvaprasanna Broucher_1740981631-images-46.jpg',
                'images/Shuvaprasanna Broucher_1740981631-images-47.jpg',
                'images/Shuvaprasanna Broucher_1740981631-images-48.jpg',
                'images/Shuvaprasanna Broucher_1740981631-images-49.jpg',
                'images/Shuvaprasanna Broucher_1740981631-images-50.jpg',
                'images/Shuvaprasanna Broucher_1740981631-images-51.jpg',
                'images/Shuvaprasanna Broucher_1740981631-images-52.jpg',
                'images/Shuvaprasanna Broucher_1740981631-images-53.jpg'    // Back cover
            ];
            
            console.log('Using hardcoded list of ' + allImageSources.length + ' images');
            
            let processedCount = 0;
            let imageData = [];
            let promises = [];

            // Process images sequentially to maintain order
            const processImageSequentially = async () => {
                const imageData = [];
                
                for (let i = 0; i < allImageSources.length; i++) {
                    const src = allImageSources[i];
                    console.log('Processing image ' + (i + 1) + '/' + allImageSources.length + ': ' + src);
                    
                    try {
                        // Create a promise for each image
                        const imagePromise = new Promise((resolve) => {
                            const img = new Image();
                            img.crossOrigin = 'anonymous';
                            
                            img.onload = function() {
                                try {
                                    // Create canvas to convert image
                                    const canvas = document.createElement('canvas');
                                    const ctx = canvas.getContext('2d');
                                    
                                    // Set canvas size to match image
                                    canvas.width = img.naturalWidth || img.width;
                                    canvas.height = img.naturalHeight || img.height;
                                    
                                    // Draw image on canvas
                                    ctx.drawImage(img, 0, 0);
                                    
                                    // Convert to data URL
                                    const dataURL = canvas.toDataURL('image/jpeg', 0.8);
                                    
                                    // Store with original index to maintain order
                                    imageData.push({
                                        dataURL: dataURL,
                                        index: i,
                                        src: src
                                    });
                                    
                                    console.log('Successfully processed image ' + (i + 1) + ': ' + src);
                                    resolve();
                                    
                                } catch (error) {
                                    console.error('Error processing image:', src, error);
                                    resolve(); // Continue with other images
                                }
                            };
                            
                            img.onerror = function() {
                                console.warn('Failed to load image:', src);
                                resolve(); // Continue with other images
                            };
                            
                            // Start loading the image
                            img.src = src;
                        });
                        
                        // Wait for this image to complete before moving to next
                        await imagePromise;
                        
                    } catch (error) {
                        console.error('Error in sequential processing:', error);
                    }
                }
                
                // Sort by original index to ensure correct order
                imageData.sort((a, b) => a.index - b.index);
                
                console.log('All images processed. Total images for PDF: ' + imageData.length);
                
                if (imageData.length === 0) {
                    alert('No images could be processed for PDF generation.');
                    downloadBtn.html(originalIcon);
                    downloadBtn.prop('disabled', false);
                    return;
                }
                
                // Add each image to PDF in correct order
                imageData.forEach((imageInfo, index) => {
                    if (index > 0) {
                        pdf.addPage();
                    }
                    
                    // Calculate image dimensions to fit page
                    const pageWidth = pdf.internal.pageSize.getWidth();
                    const pageHeight = pdf.internal.pageSize.getHeight();
                    const imgWidth = pageWidth - 20; // 10mm margin on each side
                    const imgHeight = pageHeight - 20; // 10mm margin top/bottom
                    
                    // Add image to PDF
                    pdf.addImage(imageInfo.dataURL, 'JPEG', 10, 10, imgWidth, imgHeight);
                });

                // Download the PDF
                pdf.save('Shuvaprasanna-Catalogue.pdf');
                
                // Reset button
                downloadBtn.html(originalIcon);
                downloadBtn.prop('disabled', false);
                
                console.log('PDF generation completed successfully with ' + imageData.length + ' pages!');
                
                // Show success message
                alert('PDF downloaded successfully with ' + imageData.length + ' pages!');
            };

            // Start sequential processing
            processImageSequentially().catch((error) => {
                console.error('Error in sequential processing:', error);
                alert('Error generating PDF. Please try again.');
                
                // Reset button
                downloadBtn.html(originalIcon);
                downloadBtn.prop('disabled', false);
            });

        } catch (error) {
            console.error('Error creating PDF:', error);
            alert('Error creating PDF. Please try again.');
            
            // Reset button
            downloadBtn.html(originalIcon);
            downloadBtn.prop('disabled', false);
        }
    }

    // Keyboard Navigation
    $(document).keydown(function(e) {
        switch(e.keyCode) {
            case 37: // left arrow
                flipbook.turn('previous');
                break;
            case 39: // right arrow
                flipbook.turn('next');
                break;
            case 36: // home
                flipbook.turn('page', 1);
                break;
            case 35: // end
                flipbook.turn('page', pages);
                break;
        }
    });
});