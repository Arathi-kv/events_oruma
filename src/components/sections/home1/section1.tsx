
import Countdown from '@/components/elements/Countdown'
import Link from "@/components/common/Link"

export default function Section1() {
	return (
		<>

			<div className="hero1-section-area">
				<div className="bg1">
					<img src="/assets/img/bg/header-bg2.png" alt="" className="header-bg1" />
				</div>
				<div className="container">
					<div className="row">
						<div className="col-lg-6">
							<div className="hero1-header heading1">
								<h5 data-aos="fade-left" data-aos-duration={800}><img src="/assets/img/icons/sub-logo1.svg" alt="" />Culture • Learning • Wellbeing • Togetherness</h5>
								<div className="space16" />
								<h1 className="text-anime-style-3">
									A Year of Culture Learning and <br className="d-lg-block d-none" />
									Togetherness
								</h1>
								<div className="space16" />
								<p data-aos="fade-left" data-aos-duration={900}>
									Welcome to Oruma Events, a community platform created to <br></br>bring 
									expatriate families and individuals together through<br className="d-lg-block d-none" />
									 meaningful programmes throughout the year 
								</p>
								<div className="space32" />
								<div className="btn-area1" data-aos="fade-left" data-aos-duration={1100}>
									<Link href="/event-schedule" className="vl-btn1">Buy Annual Ticket</Link>
									<Link href="/about" className="vl-btn2">Explore Programmes</Link>
								</div>
							</div>
						</div>
						<div className="col-lg-5">
							<div className="header-images">
								<div className="img1" data-aos="zoom-in" data-aos-duration={1000}>
									<img src="/assets/img/all-images/hero/hero-img1.png" alt="" />
								</div>
								<div className="images-content-area" data-aos="fade-up" data-aos-duration={900}>
									<h3>THE INNOVATION SUMMIT</h3>
									<div className="space12" />
									<Link href="/#">January 15-16, 2025</Link>
									<div className="space12" />
									<Link href="/#">CITY CENTER CONVENTION CENTER, NEW YORK CITY</Link>
									<div className="space16" />
									<p>Join us for an extraordinary two-day journey into the realm of innovation at The
										Innovation Summit.</p>
								</div>
							</div>
						</div>
						<div className="col-lg-1">
						<Countdown />
						</div>
					</div>
				</div>
			</div>

		</>
	)
}
