import {
    MediaGalleryBuilder,
    MediaGalleryItemBuilder,
    SectionBuilder,
    TextDisplayBuilder,
    ThumbnailBuilder,
    ContainerBuilder,
    SeparatorBuilder,
    SeparatorSpacingSize,
    MessageFlags
} from "discord.js";

export class BotContainer extends ContainerBuilder {
    constructor(data) {
        super(data);
        this.setAccentColor(0xFFA500);
    }

    addText(content) {
        this.addTextDisplayComponents(
            new TextDisplayBuilder().setContent(content)
        );

        return this;
    }

    addDivider(spacing = SeparatorSpacingSize.Small) {
        this.addSeparatorComponents(
            new SeparatorBuilder().setDivider(true).setSpacing(spacing)
        );

        return this;
    }

    addWatermark(text = 'AlephBotVAlpha') {
        this.addText(`-# ${text}`);
        return this;
    }

    addGalery(urls) {
        const gallery = new MediaGalleryBuilder()
            .addItems(urls.map((url) => new MediaGalleryItemBuilder().setURL(url)));

        this.addMediaGalleryComponents(gallery);
        return this;
    }

    addSectionWithThumbnail(lines, thumbnailUrl) {
        this.addSectionWithThumbnail(
            new SectionBuilder()
                .addTextDisplayComponents(
                    ...lines.map((line) => new TextDisplayBuilder().setContent(line))
                )
                .setThumbnailAccessory(
                    new ThumbnailBuilder().setURL(thumbnailUrl)
                )
        );
        return this;
    }

    toPayLoad({ ephemeral = false } = {}) {
        return {
            components: [this],
            flags: ephemeral
                ? [MessageFlags.IsComponentsV2, MessageFlags.Ephemeral]
                : MessageFlags.IsComponentsV2
        };
    }

    toUpdatePayload() {
        return { components: [this] };
    }

    static success(title, description) {
        return new BotContainer()
            .setAccentColor(0x57F287)
            .addText(`### ${title}\n${description}`)
            .addDivider()
            .addWatermark();
    }

    static error(title, description) {
        return new BotContainer()
            .setAccentColor(0xED4245)
            .addText(`### ${title}\n${description}`)
            .addDivider()
            .addWatermark();
    }
}