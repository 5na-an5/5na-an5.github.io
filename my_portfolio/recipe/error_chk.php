<?php
$error = [];
$recipeName = trim((string) ($_POST['recipe_name'] ?? ''));
$category = (string) ($_POST['category'] ?? '');
$weather = (string) ($_POST['difficulty'] ?? '');
$budget = (string) ($_POST['budget'] ?? '');
$brands = trim((string) ($_POST['brands'] ?? ''));
$mainColor = (string) ($_POST['main_color'] ?? '');
$subColor = (string) ($_POST['sub_color'] ?? '');
$memo = (string) ($_POST['howto'] ?? '');

if (mb_strlen($recipeName) > 45) {
    $error['recipe_name'] = 'コーデタイトルは45文字以内で入力してください。';
}
if (!preg_match('/\A([1-9]|1[0-5])\z/', $category)) {
    $error['category'] = 'ファッション系統を選択してください。';
}
if (!preg_match('/\A[1-4]\z/', $weather)) {
    $error['difficulty'] = '当日の天気を選択してください。';
}
if ($budget !== '' && filter_var($budget, FILTER_VALIDATE_INT, ['options' => ['min_range' => 0, 'max_range' => 8388607]]) === false) {
    $error['budget'] = 'トータル予算は0円以上で入力してください。';
}
if (mb_strlen($brands) > 255) {
    $error['brands'] = 'ブランド・タグは255文字以内で入力してください。';
}
foreach (['main_color' => $mainColor, 'sub_color' => $subColor] as $field => $color) {
    if ($color !== '' && !preg_match('/\A#[0-9a-fA-F]{6}\z/', $color)) {
        $error[$field] = 'カラーコードを正しく選択してください。';
    }
}
if (mb_strlen($memo) > 320) {
    $error['howto'] = 'コーデのメモは320文字以内で入力してください。';
}

return $error;
?>
