<?php

function ladder(): void
{
    $res = 1;
    for ($i = 1; $res <= 100; $i++) {
        for ($j = 1; $j <= $i && $res <= 100; $j++) {
            echo $res++ . ' ';
        }

        echo PHP_EOL;
    }
}

function matrix(int $rows = 5, int $cols = 7): void
{
    $numbers = range(1, 1000);
    shuffle($numbers);

    $res = [];
    $colsSum = array_fill_keys(range(1, $cols), 0);
    $rowsSum = array_fill_keys(range(1, $rows), 0);

    for ($row = 0; $row < $rows; $row++) {
        for ($col = 0; $col < $cols; $col++) {
            $number = array_shift($numbers);
            $res[$row][$col] = $number;
            $rowsSum[$row + 1] += $number;
            $colsSum[$col + 1] += $number;
        }
    }

    foreach ($res as $item) {
        echo implode(' ', $item) . PHP_EOL;
    }

    echo 'Суммы строк: ';
    foreach ($rowsSum as $row => $sum) {
        echo "$row - $sum | ";
    }
    echo PHP_EOL;

    echo 'Суммы колонок: ';
    foreach ($colsSum as $col => $sum) {
        echo "$col - $sum | ";
    }
    echo PHP_EOL;
}

ladder();
matrix();
