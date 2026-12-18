// this component is the login dialog displayed in the popup

import { HttpErrorResponse } from "@angular/common/http";
import { Component, OnInit, signal, inject } from "@angular/core";
import {
  form,
  FormField,
  required,
  pattern,
  disabled,
} from "@angular/forms/signals";
import { Router } from "@angular/router";

import { passwordPage, PinboardService } from "../pinboard.service";
import { Options, StorageService } from "../storage.service";
import { logError, resolveTheme } from "../util";

export interface Login {
  token: string;
}

// an API token is two non-empty parts separated by a colon (user:hex)
const tokenPattern = /.+:.+/;

const invalidToken = "Invalid API token, please re-enter:";

// explain why the login failed, since not every error means a wrong token
function loginErrorMessage(error: unknown): string {
  const status = error instanceof HttpErrorResponse ? error.status : undefined;
  switch (status) {
    case 401:
      return invalidToken;
    case 402:
      return "Your Pinboard subscription has expired. Please renew it at pinboard.in/extend and try again:";
    case 0:
      return "Pinboard cannot be reached. Please check your connection and try again:";
    default:
      // Pinboard can also respond with a server error if the token is wrong
      return `Login failed${status ? ` (error ${status})` : ""}. Please check your API token or try again later:`;
  }
}

// Log in form

@Component({
  selector: "app-login",
  templateUrl: "./login.component.html",
  styleUrls: ["./login.component.scss"],
  imports: [FormField],
})
export class LoginComponent implements OnInit {
  private pinboard = inject(PinboardService);
  private storage = inject(StorageService);
  private router = inject(Router);

  readonly checking = signal(false);
  readonly error = signal("");

  readonly theme = signal("light");

  // the API token bound to the form; the input is disabled while logging in
  readonly model = signal<Login>({ token: "" });
  readonly form = form(this.model, (field) => {
    required(field.token);
    pattern(field.token, tokenPattern);
    disabled(field, { when: () => this.checking() });
  });

  ngOnInit() {
    this.storage.getOptions().subscribe((options) => {
      this.setTheme(options);
    });
  }

  setTheme(options: Options) {
    this.theme.set(resolveTheme(options.dark));
  }

  openPasswordPage() {
    void browser.windows.create({ url: passwordPage });
    return false;
  }

  // submit form (store token)
  submit(event: Event) {
    event.preventDefault();
    if (!this.form().valid()) {
      return;
    }
    const token = this.model().token.trim();
    if (!token) {
      return;
    }
    this.checking.set(true);
    this.pinboard.setToken(token).subscribe({
      next: (ok) => {
        this.error.set(ok ? "" : invalidToken);
        if (ok) {
          this.continue();
        } else {
          this.checking.set(false);
        }
      },
      error: (error: unknown) => {
        this.error.set(loginErrorMessage(error));
        logError(error);
        this.checking.set(false);
      },
    });
  }

  continue() {
    void this.router.navigate(["/popup"]);
  }
}
