const PaymentConsent = ({ agreed, setAgreed }) => (
<div className="consent-box">
<input
type="checkbox"
id="agree"
checked={agreed}
onChange={() => setAgreed(!agreed)}
/>
<label htmlFor="agree">
I agree to the
<a href="/terms" target="_blank"> Terms & Conditions</a>,
<a href="/privacy" target="_blank"> Privacy Policy</a>,
<a href="/refund" target="_blank"> Refund Policy</a>
</label>
</div>
);


export default PaymentConsent;