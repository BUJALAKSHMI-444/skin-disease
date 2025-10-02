// src/components/FAQ.js
import React from "react";
import "./FAQ.css";
function FAQ() {
return (
<section className="faq" id="faq">
<h2>Frequently Asked Questions</h2>
<div className="question">
<h4>How accurate is DermaDetect?</h4>
    <p>Our model is trained on thousands of clinical images and uses advanced deep learning techniques to provide highly accurate predictions. It offers a helpful and reliable first step toward understanding your skin concerns.</p>
</div>
<div className="question">
<h4>What types of skin conditions can it detect?</h4>
<p>It can detect Acne, Hyperpigmentation, Nail Psoriasis, Vitiligo and SJS-TEN.</p>
</div>
<div className="question">
<h4>Can I use this on any skin photo?</h4>
<p>Yes. But, ensure the photo is clear, zoomed in, and has good lighting. Only skin area should be visible.</p>
</div>
<div className="question">
<h4>Do I need any special camera or equipment?</h4>
<p>No special tools are needed. A clear photo from your phone works perfectly.</p>
</div>
</section>
);
}
export default FAQ;