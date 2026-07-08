import fs from "fs";
import path from "path";
import { parse } from "csv-parse/sync";
import { registerData } from "../../test-data/registData";

export function readLoginData(): registerData[] {

    const filePath = path.join(
        process.cwd(),
        "test-data",
        "registration.csv"
    );

    const fileContent = fs.readFileSync(filePath, "utf8");

    return parse(fileContent, {
        columns: true,
        skip_empty_lines: true,
        trim: true
    });

}
