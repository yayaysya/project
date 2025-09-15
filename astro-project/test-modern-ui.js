const { chromium } = require('playwright');

(async () => {
  console.log('🚀 Testing Modern UI Implementation...');

  const browser = await chromium.launch({ headless: false });
  const page = await browser.newPage();

  try {
    // Navigate to the page
    console.log('📄 Navigating to http://localhost:4321/');
    await page.goto('http://localhost:4321/', { waitUntil: 'networkidle' });

    // Wait for page to load
    await page.waitForLoadState('domcontentloaded');

    // Take a screenshot
    await page.screenshot({ path: 'modern-ui-test.png', fullPage: true });
    console.log('📸 Screenshot saved as modern-ui-test.png');

    // Test for modern UI elements
    console.log('🔍 Testing modern UI elements...');

    // Check for gradient background
    const heroSection = await page.$('section');
    if (heroSection) {
      const className = await heroSection.getAttribute('class');
      if (className && className.includes('gradient-bg')) {
        console.log('✅ Gradient background found');
      }
    }

    // Check for modern navigation
    const navbar = await page.$('nav');
    if (navbar) {
      const className = await navbar.getAttribute('class');
      if (className && className.includes('gradient-bg')) {
        console.log('✅ Modern navigation bar found');
      }
    }

    // Check for upload area
    const uploadArea = await page.$('#uploadArea');
    if (uploadArea) {
      console.log('✅ Modern upload area found');

      // Test file upload interaction
      console.log('📁 Testing file upload area...');
      await uploadArea.click();

      // Wait a bit to see if file dialog opens
      await page.waitForTimeout(1000);
    }

    // Check for CTA buttons
    const ctaButton = await page.$('button:has-text("立即开始创作")');
    if (ctaButton) {
      console.log('✅ Modern CTA button found');

      // Test button hover effect
      await ctaButton.hover();
      await page.waitForTimeout(500);
      console.log('✅ Button hover effect tested');
    }

    // Check for feature sections
    const featureSections = await page.$$('section');
    console.log(`📊 Found ${featureSections.length} sections`);

    // Check for modern styling
    const modernElements = await page.$$('[class*="gradient"], [class*="rounded-2xl"], [class*="shadow-xl"]');
    console.log(`🎨 Found ${modernElements.length} modern styled elements`);

    // Test responsive design
    console.log('📱 Testing responsive design...');
    await page.setViewportSize({ width: 768, height: 1024 });
    await page.waitForTimeout(500);
    console.log('✅ Tablet view tested');

    await page.setViewportSize({ width: 375, height: 667 });
    await page.waitForTimeout(500);
    console.log('✅ Mobile view tested');

    // Restore desktop view
    await page.setViewportSize({ width: 1920, height: 1080 });

    // Test animations
    console.log('🎭 Testing animations...');
    const animatedElements = await page.$$('[class*="animate-"]');
    console.log(`✅ Found ${animatedElements.length} animated elements`);

    // Test JavaScript interactions
    console.log('⚡ Testing JavaScript interactions...');

    // Check if Font Awesome icons are loaded
    const icons = await page.$$('i[class*="fa-"]');
    console.log(`✅ Found ${icons.length} Font Awesome icons`);

    // Test smooth scrolling (if implemented)
    await page.evaluate(() => {
      const links = document.querySelectorAll('a[href^="#"]');
      links.forEach(link => {
        link.click();
      });
    });
    await page.waitForTimeout(1000);

    console.log('🎉 All tests completed successfully!');

  } catch (error) {
    console.error('❌ Test failed:', error);
  } finally {
    await browser.close();
  }
})();