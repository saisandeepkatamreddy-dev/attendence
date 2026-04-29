function calculateAttendance() {
    let total = parseInt(document.getElementById("total").value);
    let attended = parseInt(document.getElementById("attended").value);

    if (isNaN(total) || isNaN(attended) || total <= 0 || attended < 0) {
        document.getElementById("result").innerHTML = "Please enter valid numbers!";
        return;
    }

    if (attended > total) {
        document.getElementById("result").innerHTML = "Attended cannot be more than total!";
        return;
    }

    let percentage = (attended / total) * 100;
    percentage = percentage.toFixed(2);

    let message = `Attendance: ${percentage}%<br>`;

    if (percentage >= 75) {
        let bunk = Math.floor((attended - 0.75 * total) / 0.75);
        message += `You can bunk ${bunk} classes 😎`;
    } else {
        let need = Math.ceil((0.75 * total - attended) / 0.25);
        message += `You need to attend ${need} more classes 📚`;
    }

    document.getElementById("result").innerHTML = message;
}