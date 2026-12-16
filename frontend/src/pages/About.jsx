import React from 'react';
const About = () => {
  const card = {
    background: '#27272a',
    padding: '22px',
    borderRadius: '12px',
    border: '1px solid rgba(255,255,255,0.08)',
    textAlign: 'left'
  };

  const heading = {
    color: '#f97316',
    fontSize: '1.4rem',
    marginBottom: '15px'
  };

  const skills = [
    'Java', 'JavaScript', 'C++', 'React.js',
    'Node.js', 'Express.js', 'MongoDB',
    'HTML', 'CSS', 'Bootstrap', 'Tailwind CSS',
    'SQL', 'DBMS', 'Git & GitHub'
  ];

  const projects = [
    {
      name: 'ShopNest - MERN E-commerce',
      desc: 'Full-stack e-commerce platform with user authentication, product management, cart and admin dashboard.'
    },
    {
      name: 'Shop Fusion',
      desc: 'E-commerce website developed using HTML, CSS and JavaScript.'
    },
    {
      name: 'Density-Based Traffic Control System',
      desc: 'Smart traffic management prototype using ESP, sensors and Arduino IDE.'
    }
  ];

  return (
    <div style={{
      maxWidth: '1000px',
      margin: '30px auto',
      padding: '30px 20px',
      background: '#18181b',
      borderRadius: '16px',
      color: '#fff',
      textAlign: 'center',
      boxShadow: '0 10px 40px rgba(0,0,0,0.4)'
    }}>

      {/* Profile */}
      <img
        src="/profile.jpg.jpeg"
        alt="Koushalendra"
        onError={(e) => {
          e.currentTarget.style.display = 'none';
        }}
        style={{
          width: '160px',
          height: '160px',
          borderRadius: '50%',
          objectFit: 'cover',
          border: '4px solid #f97316',
          marginBottom: '15px'
        }}
      />

      <h1 style={{ fontSize: '2.3rem', margin: '10px 0' }}>
        About Me
      </h1>

      <h2 style={{ color: '#f97316', marginBottom: '10px' }}>
        Koushalendra
      </h2>

      <h3 style={{ color: '#d4d4d8', fontWeight: '500' }}>
        MCA Student | Full Stack Developer
      </h3>

      <p style={{
        color: '#a1a1aa',
        fontSize: '1.05rem',
        lineHeight: '1.8',
        maxWidth: '750px',
        margin: '20px auto 35px'
      }}>
        Hello! I'm Koushalendra, an MCA student at KIET Group
        of Institutions. I am passionate about software development
        and building practical web applications. I enjoy working
        with Java, JavaScript and MERN Stack technologies.
        I am continuously learning new technologies and improving
        my problem-solving and development skills.
      </p>

      {/* Education */}
      <div style={{ ...card, marginBottom: '20px' }}>
        <h2 style={heading}>Education</h2>

        <p><strong>MCA</strong> - KIET Group of Institutions</p>
        <p style={{ color: '#a1a1aa' }}>2025 - 2027</p>

        <hr style={{ borderColor: '#3f3f46', margin: '15px 0' }} />

        <p><strong>BCA</strong> - M. M. H. College, Ghaziabad</p>
        <p style={{ color: '#a1a1aa' }}>2022 - 2025</p>
      </div>

      {/* Skills */}
      <div style={{ ...card, marginBottom: '20px' }}>
        <h2 style={heading}>Technical Skills</h2>

        <div style={{
          display: 'flex',
          flexWrap: 'wrap',
          gap: '10px'
        }}>
          {skills.map((skill) => (
            <span key={skill} style={{
              background: 'rgba(249,115,22,0.12)',
              color: '#fb923c',
              padding: '9px 15px',
              borderRadius: '20px',
              border: '1px solid rgba(249,115,22,0.3)',
              fontSize: '0.9rem'
            }}>
              {skill}
            </span>
          ))}
        </div>
      </div>

      {/* Experience */}
      <div style={{ ...card, marginBottom: '20px' }}>
        <h2 style={heading}>Experience</h2>

        <h3>Web Development Intern</h3>
        <p style={{ color: '#fb923c' }}>
          Tavishi Advisory & Consultancy Services Pvt. Ltd.
        </p>
        <p style={{ color: '#a1a1aa', lineHeight: '1.7' }}>
          Working on web application development, frontend
          integration, backend APIs and database management.
        </p>
      </div>

      {/* Projects */}
      <div style={{ ...card, marginBottom: '20px' }}>
        <h2 style={heading}>My Projects</h2>

        {projects.map((project, index) => (
          <div key={project.name} style={{
            marginBottom: '20px',
            paddingBottom: '15px',
            borderBottom: index !== projects.length - 1
              ? '1px solid #3f3f46'
              : 'none'
          }}>
            <h3 style={{ color: '#fff' }}>{project.name}</h3>
            <p style={{
              color: '#a1a1aa',
              lineHeight: '1.6'
            }}>
              {project.desc}
            </p>
          </div>
        ))}
      </div>

      {/* Social Links */}
      <div style={{ marginTop: '30px' }}>
        <h2 style={heading}>Connect With Me</h2>

        <div style={{
          display: 'flex',
          flexWrap: 'wrap',
          justifyContent: 'center',
          gap: '12px'
        }}>
          <a
            href="https://github.com/krishna-ace"
            target="_blank"
            rel="noreferrer"
            style={linkStyle}
          >
            GitHub
          </a>

          <a
            href="https://linkedin.com/in/koushalendra"
            target="_blank"
            rel="noreferrer"
            style={linkStyle}
          >
            LinkedIn
          </a>
        </div>
      </div>

      <p style={{
        color: '#71717a',
        marginTop: '35px',
        fontSize: '0.9rem'
      }}>
        © 2026 Koushalendra. All Rights Reserved.
      </p>

    </div>
  );
};

const linkStyle = {
  display: 'inline-block',
  padding: '12px 25px',
  background: '#f97316',
  color: '#fff',
  borderRadius: '8px',
  textDecoration: 'none',
  fontWeight: 'bold'
};

export default About;
