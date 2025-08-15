export default function Contact() {
  return (
    <div className="center-container">
        <div className="form-container">
      <h1>Contact Us</h1>
      <form>
        <input type="text" placeholder="Your Name" required />
        <input type="email" placeholder="Your Email" required />
        <textarea placeholder="Message" rows="5"></textarea>
        <button type="submit">Send</button>
      </form>
      </div>
    </div>
  );
}
