const Hero = ({ data }) => {
  // data => c'est le data.restaurant originel
  return (
    <section className="hero">
      <div className="container">
        <div>
          <h1>{data.name}</h1>
          <p>{data.description}</p>
        </div>
        <img
          src={data.picture}
          alt="très appétissante présentation de brunch"
        />
      </div>
    </section>
  );
};

export default Hero;
