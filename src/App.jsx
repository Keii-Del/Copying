import { useState } from "react";
import groupImg from "./assets/group.svg";
import searchImg from "./assets/search.svg";
import bagImg from "./assets/shopping-bag.svg";
import biruImg from "./assets/logo.png";
import igImg from "./assets/instagram.png";
import fbImg from "./assets/facebook.png";
import pinImg from "./assets/application.png";
import "./App.css";

function Gambar() {
  return <img src="https://picsum.photos/200/300" width={480} />;
}

function App() {
  return (
    <>
      <div className="bg-white font-plex-mono">
        <div className="">
          <header className="flex justify-between mx-auto px-12 py-5 fixed top-0 left-0 z-50 bg-white w-full">
            <img src={biruImg} width={55} />
            <div className=" flex flex-row gap-4 items-center text-blue-700/75 text-xl font-medium transition hover:decoration-yellow-400">
              <a
                href=""
                className="hover:underline hover:text-yellow-500 hover:scale-105 hover:font-semibold transition"
              >
                OUR STORY
              </a>
              <a
                href=""
                className="hover:underline hover:text-yellow-500 hover:scale-105 hover:font-semibold transition"
              >
                FASHION
              </a>
              <a
                href=""
                className="hover:underline hover:text-yellow-500 hover:scale-105 hover:font-semibold transition"
              >
                HOME
              </a>
              <a
                href=""
                className="hover:underline hover:text-yellow-500 hover:scale-105 hover:font-semibold transition"
              >
                COFFE HOUSE
              </a>
              <a
                href=""
                className="hover:text-yellow-500 hover:underline hover:scale-105 hover:font-semibold transition"
              >
                FAQ
              </a>
              <img
                className="hover:scale-105 hover:font-semibold transition"
                src={searchImg}
                width={20}
              />
              <img
                className="hover:scale-105 hover:font-semibold transition"
                src={groupImg}
                width={20}
              />
              <img
                className="hover:scale-105 hover:font-semibold transition"
                src={bagImg}
                width={20}
              />
            </div>
          </header>

          <section className="py-16">
            <h1 className="flex font-semibold text-3xl text-center justify-center pb-5">
              Furniture
            </h1>
            <div className="grid grid-cols-4">
              <Gambar />
              <Gambar />
              <Gambar />
              <Gambar />
            </div>
          </section>

          <section className="py-6">
            <div className="max-w-5xl mx-auto">
              <p className="flex justify-center items-center text-center text-sm">
                Birubeeru’s journey in furniture design began over 40 years ago
                with Yusman Siswandi. Inspired by his love of antiques, Yusman
                first designed pieces for his own home—works that later evolved
                into a collection cherished beyond his walls. <br />
                <br />
                <br />
                <br />
                All of our furniture is produced in-house at our workshop in
                Solo, where artisans carry forward this legacy of craft. Each
                piece is created in limited quantities, reflecting both the
                rarity of the materials and the time required for true
                workmanship. Our primary wood, teak, is sourced responsibly from
                inactive plantations in Java, complemented by other noble woods
                such as Ambon, Suar, and Sonokeling. <br />
                <br />
                <br />
                <br />
                Details define our work. From credenzas with intricate spirals
                to finely carved lines, every ornament is hand-carved by
                artisans. No two pieces are ever identical—each is a singular
                creation, impossible to mass-produce, and imbued with the
                authenticity of handcraft.
              </p>
            </div>
          </section>

          <section className="py-12">
            <h1 className="flex font-semibold text-3xl text-center justify-center">
              Chairs
            </h1>
            <div className="grid grid-cols-4 max-w-7xl mx-auto pt-5">
              <Gambar />
              <Gambar />
              <Gambar />
              <Gambar />
            </div>
          </section>

          <section className="py-12">
            <h1 className="flex font-semibold text-3xl text-center justify-center">
              Tables
            </h1>
            <div className="grid grid-cols-4 max-w-7xl mx-auto pt-5">
              <Gambar />
              <Gambar />
              <Gambar />
              <Gambar />
            </div>
          </section>

          <section className="py-12">
            <h1 className="flex font-semibold text-3xl text-center justify-center">
              Credenza{" "}
            </h1>
            <div className="grid grid-cols-4 max-w-7xl mx-auto pt-5">
              <Gambar />
              <Gambar />
              <Gambar />
              <Gambar />
            </div>
          </section>

          <section className="py-12">
            <h1 className="flex font-semibold text-3xl text-center justify-center">
              Room Dividers
            </h1>
            <div className="grid grid-cols-4 max-w-7xl mx-auto pt-5">
              <Gambar />
              <Gambar />
              <Gambar />
              <Gambar />
            </div>
          </section>

          <section className="py-12">
            <div className="max-w-3xl mx-auto">
              <div className="flex flex-col justify-center text-center">
                <h1 className="text-3xl font-semibold">Contact Us</h1>
                <p className="text-xs p-5">
                  Reach out to us if you have any questions about our furniture.
                </p>
              </div>
              <form className="grid grid-cols-2 grid-templa gap-4 text-sm">
                <input
                  className="p-2 border-b border-black/40 "
                  type="name"
                  placeholder="Nama*"
                />
                <input
                  className="p-2 border-b border-black/40"
                  type="email"
                  placeholder="Email*"
                />
                <input
                  className="p-2 border-b border-black/40 col-span-2"
                  type="email"
                  placeholder="phone*"
                />
                <textarea
                  className="p-2 border border-black/40 col-span-2 w-full resize-y"
                  name=""
                  placeholder="Message*"
                  rows={9}
                  id=""
                ></textarea>
              </form>
              <p className="text-xs pt-6 pb-6">
                This site is protected by Captcha and the Captcha{" "}
                <a
                  className="text-blue-400 underline underline-offset-2"
                  href="https://www.hcaptcha.com/privacy"
                >
                  Privacy Policy
                </a>{" "}
                and{" "}
                <a
                  className="text-blue-400 underline underline-offset-2"
                  href="https://www.hcaptcha.com/terms"
                >
                  Terms of Service
                </a>{" "}
                apply.
              </p>
              <button className="text-white bg-blue-500/70 px-14 py-3">
                SEND
              </button>
            </div>
          </section>

          <section className="py-12 bg-blue-600/85">
            <div className="flex flex-row text-white p-24 justify-between align-middle">
              <div>
                <h1>CONTACT US</h1>
                <p>hello@birubeeru.com</p>
                <p>WA: +62 811-3980-988</p>
                <a
                  className="underline underline-offset-4"
                  href="https://birubeeru.com/?chat"
                >
                  Chat With Us
                </a>
              </div>

              <div className="flex flex-col">
                <h1>Resource</h1>
                <a className="hover:underline" href="">
                  My Account
                </a>
                <a className="hover:underline" href="">
                  Product Care
                </a>
                <a className="hover:underline" href="">
                  Return & Exchange
                </a>
                <a className="hover:underline" href="">
                  Furniture
                </a>
                <a className="hover:underline" href="">
                  Interior & Architecture
                </a>
                <a className="hover:underline" href="">
                  Our Showrooms & Stockist
                </a>
                <a className="hover:underline" href="">
                  Birubeeru Coffee House
                </a>
              </div>

              <div className="flex flex-col gap-2">
                <h1>SOCIAL</h1>
                <img src={fbImg} alt="" width={25} height={15} />
                <img src={igImg} alt="" width={25} height={15} />
                <img src={pinImg} alt="" width={25} height={15} />
              </div>

              <div className="text-white flex flex-col">
                <h1 className="pb-2">JOIN OUR MAILING LIST</h1>
                <input
                  className="text-white border-b pb-3 border-white/40"
                  placeholder="Enter email"
                  type="text"
                />
                <a
                  className="underline underline-offset-5 decoration-white/40"
                  href=""
                >
                  Join our circle
                </a>
              </div>
            </div>
          </section>

          <footer className="bg-blue-600/85 text-white">
            <div className="flex mx-4 pb-3 text-xs">
              <a className="hover:underline" href="">© 2026, Birubeeru | </a>
              <a href=""> Terms of Service | </a>
              <a href=""> Privacy Policy| </a>
              <a href=""> Return & Exchange Policy |</a>
            </div>
          </footer>
        </div>
      </div>
    </>
  );
}
export default App;
