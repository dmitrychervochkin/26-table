import { Check, Square } from "lucide-react";
import "./tableRow.scss";

interface TableRowProps {
    user: {
        name: string;
        phone: string;
        email: string;
        date: string;
        score: number;
        country: string;
        check: boolean;
    };
    onToggle: () => void;
}

export const TableRow = ({ user, onToggle }: TableRowProps) => {
    const { name, phone, email, date, score, country, check } = user;

    return (
        <tr
            className="table-row"
            style={{ color: check ? "#a2a2a2" : "black" }}
        >
            <td className="checkbox" onClick={onToggle}>
                {check ? <Check /> : <Square />}
            </td>
            <td>{name}</td>
            <td>{phone}</td>
            <td>{email}</td>
            <td>{date}</td>
            <td>{score}</td>
            <td>{country}</td>
        </tr>
    );
};
