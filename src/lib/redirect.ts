import { NextResponse } from "next/server";
import { QF } from "./qf/config";
/** Absolute redirect built from APP_URL, so it is right behind a proxy too. 303 so a POST becomes a GET. */
export const go = (path: string) => NextResponse.redirect(new URL(path, QF.appUrl), 303);
