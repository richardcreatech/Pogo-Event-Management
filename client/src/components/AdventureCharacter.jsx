// "Pip" — one rig, driven by --wake (0 asleep → 1 awake) and --enter (walks into the door)
export default function AdventureCharacter() {
  return (
    <div className="hero" aria-hidden="true">
      <div className="hero__bob">
        <div className="hero__body">
          <i className="hero__arm hero__arm--l" />
          <i className="hero__arm hero__arm--r" />
          <i className="hero__leg hero__leg--l" />
          <i className="hero__leg hero__leg--r" />
          <div className="hero__head">
            <i className="hero__ear hero__ear--l" />
            <i className="hero__ear hero__ear--r" />
            <span className="hero__eye hero__eye--l" />
            <span className="hero__eye hero__eye--r" />
            <i className="hero__cheek" />
            <i className="hero__mouth" />
          </div>
        </div>
      </div>
      <b className="hero__zzz">z</b>
    </div>
  );
}
