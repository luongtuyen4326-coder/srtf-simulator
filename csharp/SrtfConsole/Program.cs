using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;

// Mô phỏng lập lịch CPU SRTF (Shortest Remaining Time First) - có ngắt.
// Cứ mỗi đơn vị thời gian: chọn tiến trình đã đến, chưa xong, có thời gian còn lại nhỏ nhất.

class Process
{
    public string Pid;
    public int Arrival;     // thời điểm đến
    public int Burst;       // thời gian cần CPU
    public int Remaining;   // thời gian còn lại
    public int Start = -1;  // lần chạy đầu tiên (-1 = chưa chạy)
    public int Completion;  // thời điểm hoàn thành
}

class Segment               // một đoạn trên biểu đồ Gantt
{
    public string Pid;      // null = CPU idle
    public int Start, End;
}

class Program
{
    static void Main()
    {
        Console.OutputEncoding = Encoding.UTF8;
        Console.WriteLine("MÔ PHỎNG LẬP LỊCH CPU - SRTF\n");

        List<Process> processes = ReadProcesses();
        List<Segment> gantt = Simulate(processes, out int contextSwitches);
        PrintResult(processes, gantt, contextSwitches);
    }

    // Nhập dữ liệu: Enter để dùng dữ liệu mẫu, hoặc nhập số tiến trình rồi nhập từng dòng.
    static List<Process> ReadProcesses()
    {
        Console.Write("Số tiến trình (Enter = dùng dữ liệu mẫu): ");
        string line = Console.ReadLine();

        if (string.IsNullOrWhiteSpace(line))
        {
            return new List<Process>
            {
                new Process { Pid = "P1", Arrival = 0, Burst = 8 },
                new Process { Pid = "P2", Arrival = 1, Burst = 4 },
                new Process { Pid = "P3", Arrival = 2, Burst = 9 },
                new Process { Pid = "P4", Arrival = 3, Burst = 5 },
            };
        }

        int n = int.TryParse(line, out int count) && count > 0 ? count : 1;
        var list = new List<Process>();
        for (int i = 1; i <= n; i++)
        {
            int arrival = ReadInt($"P{i} - Arrival (>= 0): ", 0);
            int burst = ReadInt($"P{i} - Burst (>= 1): ", 1);
            list.Add(new Process { Pid = "P" + i, Arrival = arrival, Burst = burst });
        }
        return list;
    }

    // Đọc một số nguyên >= min, nhập sai thì hỏi lại.
    static int ReadInt(string message, int min)
    {
        while (true)
        {
            Console.Write(message);
            if (int.TryParse(Console.ReadLine(), out int value) && value >= min)
                return value;
            Console.WriteLine("  Giá trị không hợp lệ, nhập lại.");
        }
    }

    // Thuật toán SRTF. Trả về danh sách đoạn Gantt, đồng thời điền Start/Completion cho từng tiến trình.
    static List<Segment> Simulate(List<Process> processes, out int contextSwitches)
    {
        foreach (var p in processes) p.Remaining = p.Burst;

        var gantt = new List<Segment>();
        Process last = null;    // tiến trình chạy ở đơn vị thời gian trước
        int time = 0, finished = 0;
        contextSwitches = 0;

        while (finished < processes.Count)
        {
            // Chọn remaining nhỏ nhất; hòa thì ưu tiên đến trước, rồi theo thứ tự nhập.
            Process current = processes
                .Where(p => p.Arrival <= time && p.Remaining > 0)
                .OrderBy(p => p.Remaining)
                .ThenBy(p => p.Arrival)
                .FirstOrDefault();

            if (current == null)            // chưa có tiến trình nào đến -> CPU idle
            {
                AddToGantt(gantt, null, time);
                last = null;
                time++;
                continue;
            }

            // Tiến trình trước chưa xong mà bị thay -> bị ngắt (chuyển ngữ cảnh).
            if (last != null && last != current && last.Remaining > 0)
                contextSwitches++;

            if (current.Start < 0) current.Start = time;    // ghi lần chạy đầu tiên

            current.Remaining--;            // chạy 1 đơn vị thời gian
            AddToGantt(gantt, current.Pid, time);
            time++;

            if (current.Remaining == 0)     // chạy xong
            {
                current.Completion = time;
                finished++;
            }
            last = current;
        }
        return gantt;
    }

    // Thêm 1 đơn vị thời gian vào Gantt; nếu cùng tiến trình với đoạn trước thì kéo dài đoạn đó.
    static void AddToGantt(List<Segment> gantt, string pid, int time)
    {
        if (gantt.Count > 0 && gantt[gantt.Count - 1].Pid == pid)
            gantt[gantt.Count - 1].End = time + 1;
        else
            gantt.Add(new Segment { Pid = pid, Start = time, End = time + 1 });
    }

    static void PrintResult(List<Process> processes, List<Segment> gantt, int contextSwitches)
    {
        Console.WriteLine("\nBiểu đồ Gantt:");
        Console.Write("|");
        foreach (var s in gantt) Console.Write($" {(s.Pid ?? "idle"),-4}|");
        Console.WriteLine();
        Console.Write("0");
        foreach (var s in gantt) Console.Write($"{s.End,6}");
        Console.WriteLine("\n");

        // TAT = CT - AT;  WT = TAT - BT;  RT = lần chạy đầu - AT
        Console.WriteLine("PID   AT   BT   CT  TAT   WT   RT");
        double sumTat = 0, sumWt = 0, sumRt = 0;
        foreach (var p in processes)
        {
            int tat = p.Completion - p.Arrival;
            int wt = tat - p.Burst;
            int rt = p.Start - p.Arrival;
            sumTat += tat; sumWt += wt; sumRt += rt;
            Console.WriteLine($"{p.Pid,-4}{p.Arrival,4}{p.Burst,5}{p.Completion,5}{tat,5}{wt,5}{rt,5}");
        }

        int n = processes.Count;
        int totalTime = gantt[gantt.Count - 1].End;
        int busy = gantt.Where(s => s.Pid != null).Sum(s => s.End - s.Start);

        Console.WriteLine($"\nTAT trung bình : {sumTat / n:F2}");
        Console.WriteLine($"WT  trung bình : {sumWt / n:F2}");
        Console.WriteLine($"RT  trung bình : {sumRt / n:F2}");
        Console.WriteLine($"CPU utilization: {100.0 * busy / totalTime:F2}%");
        Console.WriteLine($"Số lần bị ngắt : {contextSwitches}");
    }
}
