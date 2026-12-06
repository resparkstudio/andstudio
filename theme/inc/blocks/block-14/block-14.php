<?php

use Spatie\Color\Hex;


$anchor_title = get_field('anchor_title');
$boxed = get_field('boxed');
$title = get_field('title');
$description = get_field('description');
$link = get_field('link');
$color_rows = get_field('color_rows');

andstudio_display_block_preview_img($block);
?>



<section class="<?php echo esc_attr(andstudio_get_section_classes($boxed)) ?>" id="<?php echo esc_attr(andstudio_construct_anchor_slug($anchor_title)) ?>">

    <div class="container bg-neutral-white md:rounded-xl md:pt-16 md:pb-14">
        <div class="flex flex-col gap-6 md:grid md:grid-cols-2 md:gap-y-8 md:gap-x-5">
            <?php if ($title) : ?>
                <h2 class="text-h1-mobile md:text-h1 md:max-w-135"><?php echo esc_html($title) ?></h2>
            <?php endif ?>

            <div class="md:row-start-2 md:col-start-2 md:flex md:justify-end">
                <div class="md:max-w-145">
                    <?php if ($description) : ?>
                        <div class="andstudio-wysiwyg-container text-body-s md:text-body-m">
                            <?php echo wp_kses_post($description) ?>
                        </div>
                    <?php endif ?>

                    <?php if ($link) :
                        $link_target = $link['target'] ? $link['target'] : '_self'; ?>
                        <a class="hidden md:block mt-8 text-brand-primary underline" href="<?php echo esc_url($link['url']) ?>" target="<?php echo esc_attr($link_target) ?>"><?php echo esc_html($link['title']) ?></a>
                    <?php endif ?>
                </div>
            </div>
        </div>

        <?php if ($color_rows) : ?>
            <div class="mt-4 flex flex-col gap-6 md:mt-16 md:gap-10">
                <?php foreach ($color_rows as $row) :
                    $column_count = $row['column_count'];
                    $row_items = $row['item'];
                ?>
                    <div style="grid-template-columns: repeat(<?php echo esc_attr($column_count) ?>, 1fr);" class="flex flex-col gap-6 md:grid md:gap-5">
                        <?php foreach ($row_items as $item) :
                            $text_color_class = $item['text_color'] === 'light' ? 'text-neutral-white' : 'text-neutral-black';
                            $hex_color = !empty($item['color']) ? Hex::fromString($item['color']) : null;
                            $is_white = $item['color'] === '#ffffff';
                            $pantone_color = $item['pantone_code'];
                            $rgb_override = $item['rgb_override'] ?? null;
                            $cmyk_override = $item['cmyk_override'] ?? null;
                            $additional_info = $item['additional_info'] ?? null;

                            if ($rgb_override) {
                                $rgb_display = $rgb_override;
                            } elseif ($hex_color) {
                                $rgb_color = $hex_color->toRgb();
                                $rgb_display = $rgb_color->red() . ', ' . $rgb_color->green() . ', ' . $rgb_color->blue();
                            } else {
                                $rgb_display = null;
                            }

                            if ($cmyk_override) {
                                $cmyk_display = $cmyk_override;
                            } elseif ($hex_color) {
                                $cmyk_color = $hex_color->toCmyk();
                                $cmyk_display = round($cmyk_color->cyan() * 100) . ', ' .
                                    round($cmyk_color->magenta() * 100) . ', ' .
                                    round($cmyk_color->yellow() * 100) . ', ' .
                                    round($cmyk_color->key() * 100);
                            } else {
                                $cmyk_display = null;
                            }
                        ?>

                            <div class="w-full pt-6 border-t border-neutral-grey-2 first:pt-0 first:border-t-0 md:pt-0 md:border-t-0 md:col-span-1">
                                <div style="background-color: <?php echo esc_attr($item['color']) ?>;" class="rounded-lg p-4 w-full h-42 md:h-76.25 <?php echo esc_attr($text_color_class) ?> <?php echo esc_attr($is_white ? 'border border-neutral-grey-1' : '') ?>">
                                    <h3 class="text-body-s"><?php echo esc_html($item['color_name']) ?></h3>
                                </div>

                                <div class="flex flex-col mt-3 text-body-s md:mt-6">
                                    <?php if ($hex_color) : ?>
                                        <div x-data="copyColor" class="flex justify-between items-center">
                                            <?php echo esc_html($hex_color) ?>
                                            <button x-show="!copied" @click="copy('<?php echo esc_html($hex_color) ?>')">
                                                <svg class="w-6 h-6 text-neutral-black" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                    <path d="M20 9H11C9.89543 9 9 9.89543 9 11V20C9 21.1046 9.89543 22 11 22H20C21.1046 22 22 21.1046 22 20V11C22 9.89543 21.1046 9 20 9Z" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" />
                                                    <path d="M5 15H4C3.46957 15 2.96086 14.7893 2.58579 14.4142C2.21071 14.0391 2 13.5304 2 13V4C2 3.46957 2.21071 2.96086 2.58579 2.58579C2.96086 2.21071 3.46957 2 4 2H13C13.5304 2 14.0391 2.21071 14.4142 2.58579C14.7893 2.96086 15 3.46957 15 4V5" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" />
                                                </svg>
                                            </button>
                                            <div x-show="copied" class="flex gap-1.5">
                                                <svg class="w-6 h-6" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                    <path d="M18 6L7 17L2 12" stroke="#0EBC7D" stroke-linecap="round" stroke-linejoin="round" />
                                                    <path d="M22 10L14.5 17.5L13 16" stroke="#0EBC7D" stroke-linecap="round" stroke-linejoin="round" />
                                                </svg>
                                                <span class="text-body-xs"><?php esc_html_e('Copied!', 'andstudio') ?></span>
                                            </div>
                                        </div>
                                    <?php endif ?>

                                    <?php if ($rgb_display) : ?>
                                        <span>RGB: <?php echo esc_html($rgb_display) ?></span>
                                    <?php endif ?>

                                    <?php if ($cmyk_display) : ?>
                                        <span>CMYK: <?php echo esc_html($cmyk_display) ?></span>
                                    <?php endif ?>

                                    <?php if ($pantone_color) : ?>
                                        <span>Pantone: <?php echo esc_html($pantone_color) ?></span>
                                    <?php endif ?>

                                    <?php if ($additional_info) : ?>
                                        <span><?php echo esc_html($additional_info) ?></span>
                                    <?php endif ?>
                                </div>
                            </div>
                        <?php endforeach ?>
                    </div>
                <?php endforeach ?>
            </div>
        <?php endif ?>
    </div>
</section>