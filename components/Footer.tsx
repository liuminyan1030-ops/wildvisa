/*
  Student Name: Hoang Yen Nguyen
  Date: December 2, 2026

  Program: Footer for the WildVista course project.
  This footer is rendered from layout.tsx, so it appears on every route
  including /login, /register, and /staff. It is a server component with
  no props and no database calls.

  Input: none. There are no props.
  Processing: render the team name and course line.
  Output: the site footer at the bottom of every page.
*/

export default function Footer() {
  return (
    <footer className="bg-emerald-900 text-white py-4 mt-auto text-center text-sm">
      <p>Contact Information :</p>
      <p>Email:wildvista@my.bcit.ca | Phone: 403-123-4567</p>
      <p> &copy; WildVista. All rights reserved.</p>
    </footer>
  );
}
