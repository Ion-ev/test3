import './App.css'

function App() {
  return (
    <>
      <div className="header">
        <div className="header-left">
          <div className="bbc-logo">
            <div className="bbc-block">B</div>
            <div className="bbc-block">B</div>
            <div className="bbc-block">C</div>
          </div>
          <nav className="header-nav">
            <a href="#">⚲</a>
            <a href="#">☰ Menu</a>
            <a href="#">🔍 Search</a>
            <a href="#">⊕ Account</a>
            <a href="#">☰ More</a>
          </nav>
        </div>
        <div className="header-right">
          <a href="#">US Election</a>
        </div>
      </div>

      <div className="news-header">
        <div style={{ maxWidth: '1280px', margin: '0 auto' }}>
          <div className="news-title">NEWS</div>
          <nav className="news-nav">
            <a href="#">Home</a>
            <a href="#">Israel-Gaza War</a>
            <a href="#">UK</a>
            <a href="#">Cost of Living</a>
            <a href="#">World</a>
            <a href="#">Business</a>
            <a href="#">Politics</a>
            <a href="#">Technology</a>
            <a href="#">Science</a>
            <a href="#">Health</a>
            <a href="#">Family & Education</a>
            <a href="#">Education</a>
            <a href="#">Entertainment & Arts</a>
          </nav>
        </div>
      </div>

      <div className="container">
        <div className="breadcrumb">
          <a href="#">Home</a> &gt; <a href="#">News</a> &gt; UK
        </div>

        <div className="hero-section">
          <div className="hero-main">
            <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='800' height='500'%3E%3Crect fill='%234a5d7a' width='800' height='500'/%3E%3C/svg%3E" alt="Hero" />
            <div className="hero-caption">
              <h2>At least 10 killed in NZ university student exchange programme</h2>
              <p>The incident took place during a field trip near Wellington</p>
            </div>
          </div>
          <div className="hero-sidebar">
            <div className="news-card">
              <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='300' height='140'%3E%3Crect fill='%235a7399' width='300' height='140'/%3E%3C/svg%3E" alt="News" />
              <div className="news-card-content">
                <h3>Gisèle Pelicot's ex-husband jailed for 20 years in rape case</h3>
                <div className="time">3 hrs ago</div>
              </div>
            </div>
            <div className="news-card">
              <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='300' height='140'%3E%3Crect fill='%23c89666' width='300' height='140'/%3E%3C/svg%3E" alt="News" />
              <div className="news-card-content">
                <h3>Alleged gunman in health CEO shooting found with manifesto</h3>
                <div className="time">2 hrs ago</div>
              </div>
            </div>
            <div className="news-card">
              <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='300' height='140'%3E%3Crect fill='%237a8c99' width='300' height='140'/%3E%3C/svg%3E" alt="News" />
              <div className="news-card-content">
                <h3>Fed cuts interest rates but signals slower pace</h3>
                <div className="time">4 hrs ago</div>
              </div>
            </div>
            <div className="news-card">
              <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='300' height='140'%3E%3Crect fill='%23b89a7a' width='300' height='140'/%3E%3C/svg%3E" alt="News" />
              <div className="news-card-content">
                <h3>Man arrested over alleged 'hit list' targeting MPs</h3>
                <div className="time">5 hrs ago</div>
              </div>
            </div>
          </div>
        </div>

        <div className="secondary-news">
          <div className="small-card">
            <h4>🔴 UK tracking missiles. Some already fired, more expected, Israel says</h4>
            <div className="time">33 min ago • Israel-Gaza War</div>
          </div>
          <div className="small-card">
            <h4>Israeli strikes on Gaza kill 150 people in 48 hours, health ministry says</h4>
            <div className="time">5 hrs ago • Israel-Gaza War</div>
          </div>
          <div className="small-card">
            <h4>Court orders Lockerbie bomb suspect to be tried in Scotland</h4>
            <div className="time">6 hrs ago</div>
          </div>
          <div className="small-card">
            <h4>New Zealand's new Labour government sworn in</h4>
            <div className="time">7 hrs ago</div>
          </div>
        </div>

        <div className="secondary-news">
          <div className="news-card">
            <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='300' height='140'%3E%3Crect fill='%23d47a5a' width='300' height='140'/%3E%3C/svg%3E" alt="News" />
            <div className="news-card-content">
              <h3>Tributes to woman who died in Swiss assisted dying clinic</h3>
              <div className="time">8 hrs ago • UK</div>
            </div>
          </div>
          <div className="news-card">
            <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='300' height='140'%3E%3Crect fill='%236a8a9a' width='300' height='140'/%3E%3C/svg%3E" alt="News" />
            <div className="news-card-content">
              <h3>Israeli army raids West Bank refugee camp</h3>
              <div className="time">9 hrs ago • Middle East</div>
            </div>
          </div>
          <div className="news-card">
            <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='300' height='140'%3E%3Crect fill='%234a5a6a' width='300' height='140'/%3E%3C/svg%3E" alt="News" />
            <div className="news-card-content">
              <h3>Teenager and teacher die in Wisconsin school shooting</h3>
              <div className="time">10 hrs ago • US & Canada</div>
            </div>
          </div>
          <div className="news-card">
            <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='300' height='140'%3E%3Crect fill='%235a6a8a' width='300' height='140'/%3E%3C/svg%3E" alt="News" />
            <div className="news-card-content">
              <h3>French MPs vote to oust PM Barnier in no-confidence vote</h3>
              <div className="time">11 hrs ago • Europe</div>
            </div>
          </div>
        </div>

        <h2 className="section-title">
          The video playlist{' '}
          <a href="#" style={{ float: 'right', fontSize: '14px', textDecoration: 'none', color: '#bb1919' }}>
            View more &gt;
          </a>
        </h2>

        <div className="video-playlist">
          <div className="video-card">
            <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='300' height='200'%3E%3Crect fill='%23c76a5a' width='300' height='200'/%3E%3C/svg%3E" alt="Video" />
            <div className="video-caption">
              <h3>Watch: What MPs said about Syria crisis</h3>
              <p className="play-icon">1 hr 23 min</p>
            </div>
          </div>
          <div className="video-card">
            <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='300' height='200'%3E%3Crect fill='%233a4a6a' width='300' height='200'/%3E%3C/svg%3E" alt="Video" />
            <div className="video-caption">
              <h3>🔴 UK tracking missiles. Some already fired, more expected</h3>
              <p className="play-icon">45 min</p>
            </div>
          </div>
          <div className="video-card">
            <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='300' height='200'%3E%3Crect fill='%234a6a7a' width='300' height='200'/%3E%3C/svg%3E" alt="Video" />
            <div className="video-caption">
              <h3>Gisèle Pelicot's ex-husband jailed for 20 years in rape case</h3>
              <p className="play-icon">2 min</p>
            </div>
          </div>
          <div className="video-card">
            <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='300' height='200'%3E%3Crect fill='%235a7a8a' width='300' height='200'/%3E%3C/svg%3E" alt="Video" />
            <div className="video-caption">
              <h3>A day in the life of a volcano photographer</h3>
              <p className="play-icon">3 min</p>
            </div>
          </div>
        </div>

        <h2 className="section-title">
          More from Scotland{' '}
          <a href="#" style={{ float: 'right', fontSize: '14px', textDecoration: 'none', color: '#bb1919' }}>
            View more &gt;
          </a>
        </h2>

        <div className="article-grid">
          <div className="news-card">
            <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='300' height='140'%3E%3Crect fill='%23d48a6a' width='300' height='140'/%3E%3C/svg%3E" alt="News" />
            <div className="news-card-content">
              <h3>🔴 175 creatures returned to Perth Zoo after 'appalling' conditions</h3>
              <div className="time">2 hrs ago • Scotland</div>
            </div>
          </div>
          <div className="news-card">
            <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='300' height='140'%3E%3Crect fill='%236a8a9a' width='300' height='140'/%3E%3C/svg%3E" alt="News" />
            <div className="news-card-content">
              <h3>Man to be charged with abduction of woman in Edinburgh</h3>
              <div className="time">3 hrs ago • Edinburgh, Fife & East</div>
            </div>
          </div>
          <div className="news-card">
            <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='300' height='140'%3E%3Crect fill='%237a9aaa' width='300' height='140'/%3E%3C/svg%3E" alt="News" />
            <div className="news-card-content">
              <h3>Plan for 20 waste-treatment sites in Scotland revealed</h3>
              <div className="time">4 hrs ago • Scotland</div>
            </div>
          </div>
          <div className="news-card">
            <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='300' height='140'%3E%3Crect fill='%235a7a9a' width='300' height='140'/%3E%3C/svg%3E" alt="News" />
            <div className="news-card-content">
              <h3>Scot Matt Murray resigns as England rugby head coach</h3>
              <div className="time">5 hrs ago • Scotland</div>
            </div>
          </div>
          <div className="news-card">
            <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='300' height='140'%3E%3Crect fill='%238a9aaa' width='300' height='140'/%3E%3C/svg%3E" alt="News" />
            <div className="news-card-content">
              <h3>Scottish Water lifts notices at Morar beaches</h3>
              <div className="time">6 hrs ago • Highlands & Islands</div>
            </div>
          </div>
        </div>

        <div className="promo-section">
          <h2>Royal Watch</h2>
          <p>Get the latest royal and royal-adjacent news straight to your inbox with our royal watch newsletter</p>
          <button className="promo-btn">Sign me up</button>
        </div>

        <h2 className="section-title">Most watched</h2>

        <div className="numbered-list">
          <div className="numbered-item">
            <div className="number">1</div>
            <h4>Cyclone hits city near Mumbai with gusts of 120kph</h4>
            <div className="time">22 hrs ago • Asia</div>
          </div>
          <div className="numbered-item">
            <div className="number">2</div>
            <h4>MPs vote in favour of legalising assisted dying</h4>
            <div className="time">4 hrs ago • UK Politics</div>
          </div>
          <div className="numbered-item">
            <div className="number">3</div>
            <h4>Ten charts on the state of Brexit four years on</h4>
            <div className="time">1 hr ago • UK Politics</div>
          </div>
          <div className="numbered-item">
            <div className="number">4</div>
            <h4>Christmas rail chaos as 48-hour strike begins</h4>
            <div className="time">23 hrs ago • UK</div>
          </div>
          <div className="numbered-item">
            <div className="number">5</div>
            <h4>Russia's economy in trouble as interest rates hit 21%</h4>
            <div className="time">19 hrs ago • Europe</div>
          </div>
        </div>

        <h2 className="section-title">Most read</h2>

        <div className="numbered-list">
          <div className="numbered-item">
            <div className="number">1</div>
            <h4>Why is Iceland experiencing volcanic eruptions?</h4>
            <div className="time">2 hrs ago • Science & Environment</div>
          </div>
          <div className="numbered-item">
            <div className="number">2</div>
            <h4>Watch Live: Pentagon holds briefing following UFO hearing</h4>
            <div className="time">1 hr ago • US & Canada</div>
          </div>
          <div className="numbered-item">
            <div className="number">3</div>
            <h4>Why did JD-Software break up?</h4>
            <div className="time">3 hrs ago • Entertainment & Arts</div>
          </div>
          <div className="numbered-item">
            <div className="number">4</div>
            <h4>Countdown star Carol Vorderman quits Twitter</h4>
            <div className="time">5 hrs ago • Entertainment & Arts</div>
          </div>
          <div className="numbered-item">
            <div className="number">5</div>
            <h4>River pollution in England: What's going on?</h4>
            <div className="time">4 hrs ago • Science & Environment</div>
          </div>
        </div>

        <div className="numbered-list" style={{ gridTemplateColumns: 'repeat(5, 1fr)' }}>
          <div className="numbered-item">
            <div className="number">6</div>
            <h4>US sued chief over 'inappropriate' relationship</h4>
            <div className="time">6 hrs ago • US & Canada</div>
          </div>
          <div className="numbered-item">
            <div className="number">7</div>
            <h4>UK to ban disposable vapes in England from June</h4>
            <div className="time">7 hrs ago • Health</div>
          </div>
          <div className="numbered-item">
            <div className="number">8</div>
            <h4>UK economy rebounds from recession with 0.1% growth</h4>
            <div className="time">8 hrs ago • Business</div>
          </div>
          <div className="numbered-item">
            <div className="number">9</div>
            <h4>Mysterious monolith appears in Wales field</h4>
            <div className="time">9 hrs ago • Wales</div>
          </div>
          <div className="numbered-item">
            <div className="number">10</div>
            <h4>EU fines Iceland and Norway over quota dispute</h4>
            <div className="time">10 hrs ago • Europe</div>
          </div>
        </div>

        <div className="promo-section">
          <h2>BBC News shorts</h2>
          <p>Watch short video stories. We bring you the hits you need for your trip and let news reach every part your inbox</p>
          <button className="promo-btn">Show me more</button>
        </div>

        <h2 className="section-title">More news on iPlayer and Sounds</h2>

        <div className="media-cards">
          <div className="media-card">
            <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='300' height='180'%3E%3Crect fill='%232a3a4a' width='300' height='180'/%3E%3C/svg%3E" alt="Media" />
            <div className="media-card-content">
              <h3>Watch live on iPlayer</h3>
            </div>
          </div>
          <div className="media-card">
            <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='300' height='180'%3E%3Crect fill='%233a4a5a' width='300' height='180'/%3E%3C/svg%3E" alt="Media" />
            <div className="media-card-content">
              <h3>Latest politics podcasts on Sounds</h3>
            </div>
          </div>
          <div className="media-card">
            <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='300' height='180'%3E%3Crect fill='%234a5a6a' width='300' height='180'/%3E%3C/svg%3E" alt="Media" />
            <div className="media-card-content">
              <h3>🔴 UN climate conference latest on iPlayer</h3>
            </div>
          </div>
          <div className="media-card">
            <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='300' height='180'%3E%3Crect fill='%235a6a7a' width='300' height='180'/%3E%3C/svg%3E" alt="Media" />
            <div className="media-card-content">
              <h3>🔴 Six Nations rugby on Sounds</h3>
            </div>
          </div>
        </div>

        <h2 className="section-title">Elsewhere on the BBC</h2>

        <div className="article-grid">
          <div className="small-card">
            <h4>Not my profile or artificial mind, why I left WhatsApp</h4>
            <div className="time">1 hr ago</div>
          </div>
          <div className="small-card">
            <h4>Seven of the darkest dramas to binge</h4>
            <div className="time">2 hrs ago</div>
          </div>
          <div className="small-card">
            <h4>Champion jockey not guilty of causing death</h4>
            <div className="time">3 hrs ago</div>
          </div>
          <div className="small-card">
            <h4>How to tell if someone has died using artificial intelligence</h4>
            <div className="time">4 hrs ago</div>
          </div>
          <div className="small-card">
            <h4>RSPCA dog gets Christmas Day visit from new family</h4>
            <div className="time">5 hrs ago</div>
          </div>
        </div>

        <div className="story-section">
          <h2>The story of Britain's biggest scam</h2>
          <p>How scammers are targeting vulnerable victims</p>
          <p style={{ fontSize: '12px', color: '#8c8c8c' }}>23 hrs ago • UK</p>
        </div>

        <h2 className="section-title">
          Sport{' '}
          <a href="#" style={{ float: 'right', fontSize: '14px', textDecoration: 'none', color: '#bb1919' }}>
            View more &gt;
          </a>
        </h2>

        <div className="article-grid">
          <div className="news-card">
            <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='300' height='140'%3E%3Crect fill='%236a8a7a' width='300' height='140'/%3E%3C/svg%3E" alt="Sport" />
            <div className="news-card-content">
              <h3>England name same XI for first cricket test against New Zealand</h3>
              <div className="time">1 hr ago • Cricket</div>
            </div>
          </div>
          <div className="news-card">
            <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='300' height='140'%3E%3Crect fill='%237a9a8a' width='300' height='140'/%3E%3C/svg%3E" alt="Sport" />
            <div className="news-card-content">
              <h3>Arteta critical of referee after 'unacceptable' red card</h3>
              <div className="time">2 hrs ago • Football</div>
            </div>
          </div>
          <div className="news-card">
            <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='300' height='140'%3E%3Crect fill='%238aaa9a' width='300' height='140'/%3E%3C/svg%3E" alt="Sport" />
            <div className="news-card-content">
              <h3>GB Para-swimmers win six medals in Manchester</h3>
              <div className="time">3 hrs ago • Paralympic Sport</div>
            </div>
          </div>
        </div>

        <div className="article-grid" style={{ marginBottom: '40px' }}>
          <div className="small-card">
            <h4>'Always excited': Ronaldo reaches 900-goal milestone</h4>
            <div className="time">4 hrs ago • Football</div>
          </div>
          <div className="small-card">
            <h4>Norris fastest in Abu Dhabi practice as McLaren eye title</h4>
            <div className="time">5 hrs ago • Formula 1</div>
          </div>
          <div className="small-card">
            <h4>India in command as Australia struggle in fourth test</h4>
            <div className="time">6 hrs ago • Cricket</div>
          </div>
          <div className="small-card">
            <h4>England lose Ashes as Australia take series</h4>
            <div className="time">7 hrs ago • Cricket</div>
          </div>
          <div className="small-card">
            <h4>England slumped back down to Earth after all-conquering Test series</h4>
            <div className="time">8 hrs ago • Rugby Union</div>
          </div>
        </div>

        <h2 className="section-title">My News</h2>

        <div className="article-grid" style={{ marginBottom: '40px' }}>
          <div className="small-card">
            <h4>Your personalized news feed</h4>
            <div className="time">Customize your news</div>
          </div>
        </div>

        <div className="article-grid">
          <div className="small-card">
            <h4>Housefly 'killed by bee and its venom' identified in fossil</h4>
            <div className="time">1 hr ago • Science & Environment</div>
          </div>
          <div className="small-card">
            <h4>Back face of elephant finally identified after decades</h4>
            <div className="time">2 hrs ago • Science & Environment</div>
          </div>
          <div className="small-card">
            <h4>Cancer lifeline 'to fund cancer care beyond NHS limits'</h4>
            <div className="time">3 hrs ago • Health</div>
          </div>
          <div className="small-card">
            <h4>George fighting 'the hard way' ahead of training camp</h4>
            <div className="time">4 hrs ago • Boxing</div>
          </div>
          <div className="small-card">
            <h4>Tonight there's drama at the County Championship</h4>
            <div className="time">5 hrs ago • Cricket</div>
          </div>
        </div>
      </div>

      <div className="promo-footer">
        <div className="promo-cards">
          <div className="promo-card">
            <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='300' height='250'%3E%3Crect fill='%23ff6b6b' width='300' height='250'/%3E%3C/svg%3E" alt="Promo" />
            <div className="promo-card-content">
              <h3>Monsterful: Meet world's largest land predator</h3>
              <p>Watch the BBC's nature documentary series</p>
              <button className="watch-btn">🔴 WATCH</button>
            </div>
          </div>
          <div className="promo-card">
            <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='300' height='250'%3E%3Crect fill='%234ecdc4' width='300' height='250'/%3E%3C/svg%3E" alt="Promo" />
            <div className="promo-card-content">
              <h3>Where's my personal space? The everyday ethics podcast</h3>
              <p>Listen on BBC Sounds</p>
              <button className="watch-btn">🔊 LISTEN</button>
            </div>
          </div>
          <div className="promo-card">
            <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='300' height='250'%3E%3Crect fill='%23ffe66d' width='300' height='250'/%3E%3C/svg%3E" alt="Promo" />
            <div className="promo-card-content">
              <h3>Who do they like: Sir Alan's apprentices</h3>
              <p>Watch on BBC iPlayer</p>
              <button className="watch-btn">🔴 WATCH</button>
            </div>
          </div>
          <div className="promo-card">
            <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='300' height='250'%3E%3Crect fill='%236c5ce7' width='300' height='250'/%3E%3C/svg%3E" alt="Promo" />
            <div className="promo-card-content">
              <h3>The Apprentice returns: New candidates</h3>
              <p>Watch the new series on BBC iPlayer</p>
              <button className="watch-btn">🔴 WATCH</button>
            </div>
          </div>
        </div>
      </div>

      <div className="footer-nav">
        <div className="footer-nav-container">
          <a href="#">Home</a>
          <a href="#">News</a>
          <a href="#">Sport</a>
          <a href="#">Business</a>
          <a href="#">Innovation</a>
          <a href="#">Culture</a>
          <a href="#">Travel</a>
          <a href="#">Earth</a>
          <a href="#">Video</a>
          <a href="#">Live</a>
          <a href="#">Audio</a>
          <a href="#">Weather</a>
          <a href="#">Newsletters</a>
        </div>
      </div>

      <div className="footer-bottom">
        <div style={{ maxWidth: '1280px', margin: '0 auto' }}>
          Copyright © 2024 BBC. The BBC is not responsible for the content of external sites. Read about our approach to external linking.
        </div>
      </div>
    </>
  )
}

export default App
