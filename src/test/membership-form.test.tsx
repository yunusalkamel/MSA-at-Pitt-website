import { fireEvent, render, screen, within } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { afterEach, expect, it, vi } from "vitest";
import MembershipForm from "@/components/MembershipForm";
import { membershipQuestions } from "../../shared/membership-form.js";

afterEach(() => { vi.unstubAllGlobals(); });

it("shows the updated registration questions and does not transmit a preview submission", () => {
  const fetcher = vi.fn(); vi.stubGlobal("fetch", fetcher);
  const {container} = render(<MemoryRouter initialEntries={["/join"]}><MembershipForm /></MemoryRouter>);
  for (const q of Object.values(membershipQuestions) as {label:string}[]) expect(screen.getByText(q.label, {exact:false, selector:"label, legend"})).toBeInTheDocument();
  expect(screen.getByLabelText("Full name", {exact:false})).toBeRequired();
  expect(screen.getByLabelText("Any suggestions for MSA?")).not.toBeRequired();
  expect(screen.queryByText(/newsletter|service groupchat/i)).toBeNull();
  expect(screen.getByRole("radio",{name:"Grad School / Other"})).toBeInTheDocument();
  const groups = screen.getByRole("group", { name: "Which group chat would you like to join?" });
  fireEvent.click(within(groups).getByRole("radio", {name:"Brothers groupchat"}));
  fireEvent.click(within(groups).getByRole("radio", {name:"Sisters groupchat"}));
  expect(within(groups).getByRole("radio", {name:"Brothers groupchat"})).not.toBeChecked();
  fireEvent.change(screen.getByLabelText("Full name", {exact:false}), {target:{value:"Example Student"}});
  fireEvent.change(screen.getByLabelText("Pitt email", {exact:false}), {target:{value:"example@pitt.edu"}});
  fireEvent.change(screen.getByLabelText("Phone Number", {exact:false}), {target:{value:"555-0100"}});
  fireEvent.click(screen.getByRole("radio",{name:"Junior"}));
  for (const question of ["Have you been added to the main MSA groupchat?", "Have you followed us on Instagram (@msa.at.pitt)?"]) {
    fireEvent.click(within(screen.getByRole("group",{name: new RegExp(question.split("?")[0].replace(/[()]/g,"\\$&"))})).getByRole("radio",{name:"No"}));
  }
  fireEvent.submit(container.querySelector("form")!);
  expect(screen.getByText("Preview complete")).toBeInTheDocument();
  expect(fetcher).not.toHaveBeenCalled();
});
