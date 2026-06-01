function Profile() {
  return (
    <div className="container">
      <div className="card">
        <h2>Account Settings</h2>

        <img
          src="https://i.pravatar.cc/100"
          alt="profile"
          className="avatar"
        />

        <h3>Marry Doe</h3>
        <p>MarryDoe@gmail.com</p>

        <p style={{ marginTop: "20px" }}>
          Lorem Ipsum Dolor Sit Amet, Consetetur Sadipscing Elitr,
          Sed Diam Nonumy Eirmod Tempor Invidunt Ut Labore Et Dolore Magna.
        </p>
      </div>
    </div>
  );
}

export default Profile;
