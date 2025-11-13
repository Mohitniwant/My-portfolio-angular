import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Header } from "./components/header/header";
import { About } from "./components/about/about";
import { Contact } from "./components/contact/contact";
import { Home } from "./components/home/home";
import { Footer } from "./components/footer/footer";
import { Projects } from "./components/projects/projects";
import { Skills } from "./components/skills/skills";

@Component({
  selector: 'app-root',
  imports: [ Header, About, Contact, Home, Footer, Projects, Skills],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('my-portfolio');
}
